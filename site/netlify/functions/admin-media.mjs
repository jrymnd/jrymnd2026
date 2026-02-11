import { timingSafeEqual } from "node:crypto";
import { createClient } from "@sanity/client";

const DEFAULT_API_VERSION = "2023-10-01";
const MAX_FILES_PER_REQUEST = 40;
const MAX_FILE_SIZE_BYTES = 25 * 1024 * 1024;
const MAX_SLUG_LENGTH = 96;

function json(statusCode, body) {
  return {
    statusCode,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store"
    },
    body: JSON.stringify(body)
  };
}

function getHeader(headers, name) {
  if (!headers) {
    return "";
  }

  const target = name.toLowerCase();
  for (const [key, value] of Object.entries(headers)) {
    if (key.toLowerCase() === target && typeof value === "string") {
      return value;
    }
  }

  return "";
}

function getAdminKey(event) {
  const explicit = getHeader(event.headers, "x-admin-key").trim();
  if (explicit) {
    return explicit;
  }

  const authHeader = getHeader(event.headers, "authorization").trim();
  if (authHeader.toLowerCase().startsWith("bearer ")) {
    return authHeader.slice(7).trim();
  }

  return "";
}

function isAuthorized(event) {
  const expected = (process.env.ADMIN_UPLOAD_KEY || "").trim();
  const provided = getAdminKey(event);

  if (!expected || !provided) {
    return false;
  }

  const expectedBuffer = Buffer.from(expected, "utf8");
  const providedBuffer = Buffer.from(provided, "utf8");

  if (expectedBuffer.length !== providedBuffer.length) {
    return false;
  }

  return timingSafeEqual(expectedBuffer, providedBuffer);
}

function createSanityWriteClient() {
  const projectId =
    process.env.SANITY_PROJECT_ID || process.env.SANITY_STUDIO_PROJECT_ID || "";
  const dataset =
    process.env.SANITY_DATASET || process.env.SANITY_STUDIO_DATASET || "";
  const apiVersion = process.env.SANITY_API_VERSION || DEFAULT_API_VERSION;
  const token = process.env.SANITY_WRITE_TOKEN || "";

  if (!projectId || !dataset || !token) {
    throw new Error(
      "Missing SANITY_PROJECT_ID/SANITY_DATASET/SANITY_WRITE_TOKEN for admin upload function."
    );
  }

  return createClient({
    projectId,
    dataset,
    apiVersion,
    token,
    useCdn: false
  });
}

function basenameWithoutExt(filename) {
  const lastDot = filename.lastIndexOf(".");
  if (lastDot <= 0) {
    return filename;
  }

  return filename.slice(0, lastDot);
}

function toTitleFromFilename(filename) {
  const base = basenameWithoutExt(filename)
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!base) {
    return "Untitled";
  }

  return base
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function slugify(input) {
  const normalized = String(input || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  if (!normalized) {
    return "";
  }

  return normalized.slice(0, MAX_SLUG_LENGTH);
}

async function parseJsonBody(event) {
  const raw = Buffer.from(
    event.body || "",
    event.isBase64Encoded ? "base64" : "utf8"
  ).toString("utf8");

  if (!raw.trim()) {
    return {};
  }

  return JSON.parse(raw);
}

async function parseFormData(event) {
  const headers = new Headers();
  for (const [key, value] of Object.entries(event.headers || {})) {
    if (typeof value === "string") {
      headers.set(key, value);
    }
  }

  const bodyBuffer = Buffer.from(
    event.body || "",
    event.isBase64Encoded ? "base64" : "utf8"
  );
  const request = new Request("https://admin.local/upload", {
    method: "POST",
    headers,
    body: bodyBuffer
  });

  return request.formData();
}

async function listProjects(client) {
  const query = `*[_type == "project"] | order(title asc){
    _id,
    title,
    "slug": slug.current
  }`;

  const projects = await client.fetch(query);
  return json(200, { projects });
}

async function ensureUniqueSlug(client, preferred) {
  const base = slugify(preferred) || `project-${Date.now()}`;
  let candidate = base;
  let suffix = 2;

  while (true) {
    const count = await client.fetch(
      `count(*[_type == "project" && slug.current == $slug])`,
      { slug: candidate }
    );

    if (!count) {
      return candidate;
    }

    const suffixText = `-${suffix}`;
    candidate = `${base.slice(0, MAX_SLUG_LENGTH - suffixText.length)}${suffixText}`;
    suffix += 1;
  }
}

async function createProject(event, client) {
  let payload;
  try {
    payload = await parseJsonBody(event);
  } catch {
    return json(400, { error: "Invalid JSON body." });
  }

  const title = String(payload?.title || "").trim();
  if (!title) {
    return json(400, { error: "Missing required field: title" });
  }

  const requestedSlug = String(payload?.slug || "").trim();
  const uniqueSlug = await ensureUniqueSlug(client, requestedSlug || title);

  const created = await client.create({
    _type: "project",
    title,
    slug: {
      _type: "slug",
      current: uniqueSlug
    },
    gallery: [],
    body: []
  });

  return json(200, {
    ok: true,
    project: {
      _id: created._id,
      title: created.title,
      slug: created?.slug?.current || uniqueSlug
    }
  });
}

async function uploadImages(event, client) {
  const formData = await parseFormData(event);
  const projectId = String(formData.get("projectId") || "").trim();

  if (!projectId) {
    return json(400, { error: "Missing required field: projectId" });
  }

  const files = formData
    .getAll("images")
    .filter(
      (entry) =>
        typeof entry === "object" &&
        entry !== null &&
        typeof entry.arrayBuffer === "function"
    );

  if (!files.length) {
    return json(400, { error: "No files received. Use the field name `images`." });
  }

  if (files.length > MAX_FILES_PER_REQUEST) {
    return json(400, {
      error: `Too many files. Max ${MAX_FILES_PER_REQUEST} per request.`
    });
  }

  const galleryItems = [];
  const uploaded = [];

  for (const file of files) {
    const contentType = file.type || "";
    const size = Number(file.size || 0);

    if (!contentType.startsWith("image/")) {
      continue;
    }

    if (!Number.isFinite(size) || size <= 0 || size > MAX_FILE_SIZE_BYTES) {
      continue;
    }

    const filename = (file.name || "upload").trim() || "upload";
    const title = toTitleFromFilename(filename);
    const imageBuffer = Buffer.from(await file.arrayBuffer());
    const asset = await client.assets.upload("image", imageBuffer, {
      filename,
      contentType
    });

    galleryItems.push({
      _type: "image",
      title,
      alt: title,
      asset: {
        _type: "reference",
        _ref: asset._id
      }
    });

    uploaded.push({
      filename,
      title,
      assetId: asset._id
    });
  }

  if (!galleryItems.length) {
    return json(400, {
      error:
        "No valid images were uploaded. Files must be image/* and <= 25MB each."
    });
  }

  await client
    .patch(projectId)
    .setIfMissing({ gallery: [] })
    .append("gallery", galleryItems)
    .commit({ autoGenerateArrayKeys: true });

  return json(200, {
    ok: true,
    uploadedCount: uploaded.length,
    projectId,
    uploaded
  });
}

export async function handler(event) {
  if (event.httpMethod === "OPTIONS") {
    return {
      statusCode: 204,
      headers: {
        allow: "GET, POST, OPTIONS",
        "cache-control": "no-store"
      },
      body: ""
    };
  }

  if (!isAuthorized(event)) {
    return json(401, { error: "Unauthorized" });
  }

  let client;
  try {
    client = createSanityWriteClient();
  } catch (error) {
    return json(500, { error: error instanceof Error ? error.message : "Server misconfigured" });
  }

  try {
    if (event.httpMethod === "GET") {
      return await listProjects(client);
    }

    if (event.httpMethod === "POST") {
      const contentType = getHeader(event.headers, "content-type").toLowerCase();
      if (contentType.includes("application/json")) {
        return await createProject(event, client);
      }

      return await uploadImages(event, client);
    }

    return json(405, { error: "Method not allowed" });
  } catch (error) {
    console.error("[admin-media] request failed", error);
    return json(500, { error: "Upload failed" });
  }
}

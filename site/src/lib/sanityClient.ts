import { createClient } from "@sanity/client";

const projectId = import.meta.env.SANITY_PROJECT_ID;
const dataset = import.meta.env.SANITY_DATASET;
const apiVersion = import.meta.env.SANITY_API_VERSION || "2023-10-01";
const token = import.meta.env.SANITY_READ_TOKEN;

if (!projectId || !dataset) {
  throw new Error("Missing SANITY_PROJECT_ID or SANITY_DATASET environment variables.");
}

const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: !token,
  token
});

export default client;

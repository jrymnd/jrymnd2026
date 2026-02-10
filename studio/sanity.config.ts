import { defineConfig } from "sanity";
import { deskTool } from "sanity/desk";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./schemaTypes";
import { deskStructure } from "./schemaTypes/deskStructure";

const projectId =
  process.env.SANITY_STUDIO_PROJECT_ID ||
  process.env.SANITY_PROJECT_ID ||
  "";
const dataset =
  process.env.SANITY_STUDIO_DATASET || process.env.SANITY_DATASET || "";

if (!projectId || !dataset) {
  throw new Error(
    "Missing SANITY_STUDIO_PROJECT_ID/SANITY_PROJECT_ID or SANITY_STUDIO_DATASET/SANITY_DATASET environment variables."
  );
}

export default defineConfig({
  name: "default",
  title: "Jrymnd Studio",
  projectId,
  dataset,
  basePath: "/studio",
  plugins: [
    deskTool({
      structure: deskStructure
    }),
    visionTool()
  ],
  schema: {
    types: schemaTypes
  }
});

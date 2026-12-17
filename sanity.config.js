"use client";

import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { UploadIcon } from "@sanity/icons/Upload";

import { apiVersion, dataset, projectId } from "./src/sanity/env";
import { schema } from "./src/sanity/schemaTypes";
import { structure } from "./src/sanity/structure";
import BulkUpload from "./src/sanity/tools/BulkUpload";

export default defineConfig({
  basePath: "/studio",

  projectId,
  dataset,
  schema,

  plugins: [
    structureTool({ structure }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],

  tools: [
    {
      name: "bulk-upload",
      title: "Bulk Upload",
      icon: UploadIcon,
      component: BulkUpload,
    },
  ],
});

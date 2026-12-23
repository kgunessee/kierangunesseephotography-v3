import { getCliClient } from "sanity/cli";
import { astroDefaults } from "../src/sanity/astroDefaults.js";

const client = getCliClient({ apiVersion: "2025-02-19" });

// The slug of your astro collection
const COLLECTION_SLUG = "astro";

const ids = await client.fetch(
  `*[_type == "photograph" && $slug in collections[]->slug.current]._id`,
  { slug: COLLECTION_SLUG },
  { perspective: "raw" },
);

const defaults = Object.fromEntries(
  Object.entries(astroDefaults).map(([key, value]) => [
    `astroMetadata.${key}`,
    value,
  ]),
);

for (const id of ids) {
  await client
    .patch(id)
    .setIfMissing({ astroMetadata: {} })
    .setIfMissing(defaults)
    .commit();
}

console.log(`Updated ${ids.length} documents`);

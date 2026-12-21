import { getCliClient } from "sanity/cli";

const client = getCliClient({ apiVersion: "2025-02-19" });

const photos = await client.fetch(
  `*[_type == "photograph" && !defined(dateTaken)]{
    _id,
    "taken": image.asset->metadata.exif.DateTimeOriginal
  }`,
  {},
  { perspective: "raw" },
);

let updated = 0;

for (const { _id, taken } of photos) {
  if (!taken) continue;

  await client
    .patch(_id)
    .set({ dateTaken: taken.slice(0, 10) })
    .commit();
  updated++;
}

console.log(`Updated ${updated} of ${photos.length} documents without a date`);

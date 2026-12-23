"use client";

import { useState, useEffect, useRef } from "react";
import { useClient } from "sanity";
import { astroDefaults } from "../astroDefaults";

import {
  Box,
  Button,
  Card,
  Flex,
  Heading,
  Stack,
  Text,
  TextInput,
  Select,
  Checkbox,
} from "@sanity/ui";

import { UploadIcon } from "@sanity/icons/Upload";
import "@sanity/ui/styles.css";

const buildManualExif = (metadata = {}) => {
  const exif = metadata.exif ?? {};
  const camera = metadata.image ?? {};
  const shutter = exif.ExposureTime;

  const fields = {
    cameraMake: camera.Make?.trim(),
    cameraModel: camera.Model?.trim(),
    lensModel: exif.LensModel?.trim(),
    aperture: exif.FNumber,
    shutterSpeed: shutter
      ? shutter < 1
        ? `1/${Math.round(1 / shutter)}`
        : String(shutter)
      : undefined,
    iso: exif.ISO,
    focalLength: exif.FocalLength,
    focalLength35mm: exif.FocalLengthIn35mmFormat,
    exposureCompensation: exif.ExposureBiasValue,
    flash: Number.isInteger(exif.Flash)
      ? exif.Flash & 1
        ? "fired"
        : "notFired"
      : undefined,
  };

  // Leave out anything the file doesn't contain
  return Object.fromEntries(
    Object.entries(fields).filter(([, value]) => value != null && value !== ""),
  );
};

export default function BulkUpload() {
  const client = useClient({
    apiVersion: "2025-01-01",
  });

  const fileInput = useRef(null);

  const [files, setFiles] = useState([]);
  const [collections, setCollections] = useState([]);
  const [selectedCollection, setSelectedCollection] = useState("");
  const [uploading, setUploading] = useState(false);
  const [createDrafts, setCreateDrafts] = useState(true);
  const [dragging, setDragging] = useState(false);
  const [progress, setProgress] = useState(0);
  const [collectionError, setCollectionError] = useState("");
  const [isAstro, setIsAstro] = useState(false);

  // Fetch existing collections
  useEffect(() => {
    client
      .withConfig({
        useCdn: false,
        perspective: "published",
      })
      .fetch(
        `
                *[_type == "collection"] | order(title asc) {
                    _id,
                    title
                }
            `,
      )
      .then(setCollections)
      .catch((error) => {
        setCollectionError(error.message);
      });
  }, [client]);

  // Generate a readable title from the filename
  const generateTitle = (filename) => {
    return filename
      .replace(/\.[^/.]+$/, "")
      .replace(/[-_]+/g, " ")
      .trim()
      .replace(/\b\w/g, (char) => char.toUpperCase());
  };

  // Generate a URL-friendly slug
  const generateSlug = (title) => {
    return title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  };

  // Add files to the upload queue
  const addFiles = (selectedFiles) => {
    if (uploading) return;

    const newFiles = Array.from(selectedFiles)
      .filter((file) =>
        ["image/jpeg", "image/png", "image/webp"].includes(file.type),
      )
      .map((file) => ({
        id: crypto.randomUUID(),
        file,
        title: generateTitle(file.name),
        status: "Ready",
        error: null,
      }));

    setFiles((prev) => [...prev, ...newFiles]);
  };

  // Remove a file from the queue
  const removeFile = (id) => {
    setFiles((prev) => prev.filter((item) => item.id !== id));
  };

  // Update an individual file
  const updateFile = (id, changes) => {
    setFiles((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...changes } : item)),
    );
  };

  // Handle drag and drop
  const handleDrop = (event) => {
    event.preventDefault();
    setDragging(false);
    addFiles(event.dataTransfer.files);
  };

  // Upload photographs
  const handleUpload = async () => {
    if (!selectedCollection || uploading) return;

    const pendingFiles = files.filter((item) => item.status !== "Uploaded");

    if (!pendingFiles.length) return;

    setUploading(true);
    setProgress(0);

    let processed = 0;

    try {
      for (const item of pendingFiles) {
        try {
          updateFile(item.id, {
            status: "Uploading",
            error: null,
          });

          const title = item.title.trim();
          const slug = generateSlug(title);

          if (!title || !slug) {
            throw new Error("Please enter a valid title.");
          }

          // Upload image and extract EXIF metadata
          const asset = await client.assets.upload("image", item.file, {
            filename: item.file.name,
            extract: ["exif", "image", "palette", "lqip", "blurhash"],
          });

          updateFile(item.id, {
            status: "Creating document",
          });

          const documentId = `photo-${item.id}`;

          // Create photograph document
          await client.createIfNotExists({
            _id: createDrafts ? `drafts.${documentId}` : documentId,

            _type: "photograph",

            title,

            slug: {
              _type: "slug",
              current: `${slug}-${item.id.slice(0, 8)}`,
            },

            image: {
              _type: "image",
              asset: {
                _type: "reference",
                _ref: asset._id,
              },
            },

            collections: [
              {
                _type: "reference",
                _key: crypto.randomUUID(),
                _ref: selectedCollection,
              },
            ],

            showExif: true,
            manualExif: buildManualExif(asset.metadata),
            dateTaken: asset.metadata?.exif?.DateTimeOriginal?.slice(0, 10),
            ...(isAstro && { astroMetadata: astroDefaults }),
            featured: false,
          });

          updateFile(item.id, {
            status: "Uploaded",
          });
        } catch (error) {
          updateFile(item.id, {
            status: "Failed",
            error: error.message,
          });
        }

        processed++;

        setProgress(Math.round((processed / pendingFiles.length) * 100));
      }
    } finally {
      setUploading(false);
    }
  };

  const completed = files.filter((item) => item.status === "Uploaded").length;

  const pending = files.length - completed;

  return (
    <Box padding={4}>
      <Box
        style={{
          maxWidth: 1000,
          margin: "0 auto",
        }}
      >
        <Stack gap={5}>
          {/* Page heading */}
          <Stack gap={3}>
            <Heading size={3}>Bulk photograph upload</Heading>

            <Text muted>
              Upload multiple photographs, extract EXIF metadata and assign them
              to a collection.
            </Text>
          </Stack>

          {/* File upload area */}
          <Card
            padding={5}
            radius={3}
            tone={dragging ? "primary" : "default"}
            border
            style={{
              borderStyle: "dashed",
              textAlign: "center",
            }}
            onDragOver={(event) => {
              event.preventDefault();

              if (!uploading) {
                setDragging(true);
              }
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
          >
            <Stack gap={4}>
              <Text size={4}>
                <UploadIcon />
              </Text>

              <Heading size={2}>Drag and drop photographs here</Heading>

              <Text muted size={1}>
                JPEG, PNG and WebP
              </Text>

              <Flex justify="center">
                <Button
                  text="Browse files"
                  icon={UploadIcon}
                  mode="ghost"
                  disabled={uploading}
                  onClick={() => fileInput.current?.click()}
                />
              </Flex>
            </Stack>
          </Card>

          {/* Hidden file input */}
          <input
            ref={fileInput}
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp"
            disabled={uploading}
            style={{ display: "none" }}
            onChange={(event) => {
              addFiles(event.target.files);
              event.target.value = "";
            }}
          />

          {/* Upload settings */}
          <Card padding={4} border radius={3}>
            <Stack gap={4}>
              <Heading size={1}>Upload settings</Heading>

              {/* Collection selection */}
              <Stack gap={2}>
                <Text weight="semibold" size={1}>
                  Assign to collection
                </Text>

                <Select
                  value={selectedCollection}
                  disabled={uploading}
                  onChange={(event) =>
                    setSelectedCollection(event.target.value)
                  }
                >
                  <option value="">Select a collection</option>

                  {collections.map((collection) => (
                    <option key={collection._id} value={collection._id}>
                      {collection.title}
                    </option>
                  ))}
                </Select>

                {collectionError && <Text size={1}>{collectionError}</Text>}
              </Stack>

              {/* Draft checkbox */}
              <Flex align="center" gap={3}>
                <Checkbox
                  id="create-drafts"
                  checked={createDrafts}
                  disabled={uploading}
                  onChange={(event) => setCreateDrafts(event.target.checked)}
                />

                <Text size={1}>
                  <label htmlFor="create-drafts">
                    Create as drafts for review
                  </label>
                </Text>
              </Flex>

              <Flex align="center" gap={3}>
                <Checkbox
                  id="astro-defaults"
                  checked={isAstro}
                  disabled={uploading}
                  onChange={(event) => setIsAstro(event.target.checked)}
                />

                <Text size={1}>
                  <label htmlFor="astro-defaults">
                    Astrophotography (add equipment details)
                  </label>
                </Text>
              </Flex>

              <Text muted size={1}>
                EXIF metadata will automatically be extracted from supported
                images.
              </Text>
            </Stack>
          </Card>

          {/* Selected photographs */}
          {files.length > 0 && (
            <Stack gap={3}>
              <Flex align="center" justify="space-between">
                <Heading size={1}>
                  Selected photographs ({files.length})
                </Heading>

                <Button
                  text="Clear all"
                  mode="ghost"
                  tone="critical"
                  disabled={uploading}
                  onClick={() => {
                    setFiles([]);
                    setProgress(0);
                  }}
                />
              </Flex>

              {files.map((item) => (
                <Card
                  key={item.id}
                  padding={3}
                  border
                  radius={2}
                  tone={
                    item.status === "Failed"
                      ? "critical"
                      : item.status === "Uploaded"
                        ? "positive"
                        : "default"
                  }
                >
                  <Flex align="center" gap={3}>
                    <Box flex={1}>
                      <Stack gap={2}>
                        {/* Editable title */}
                        <TextInput
                          value={item.title}
                          aria-label="Photograph title"
                          disabled={uploading || item.status === "Uploaded"}
                          onChange={(event) =>
                            updateFile(item.id, {
                              title: event.target.value,
                            })
                          }
                        />

                        {/* File information */}
                        <Text muted size={1}>
                          {item.file.name}
                          {" · "}
                          {(item.file.size / 1024 / 1024).toFixed(2)} MB
                        </Text>

                        {/* Error message */}
                        {item.error && <Text size={1}>{item.error}</Text>}
                      </Stack>
                    </Box>

                    {/* Upload status */}
                    <Text size={1}>{item.status}</Text>

                    {/* Remove photograph */}
                    <Button
                      text="Remove"
                      aria-label="Remove photograph"
                      mode="bleed"
                      tone="critical"
                      disabled={uploading}
                      onClick={() => removeFile(item.id)}
                    />
                  </Flex>
                </Card>
              ))}
            </Stack>
          )}

          {/* Upload progress */}
          {(uploading || progress > 0) && (
            <Card padding={3} border radius={2}>
              <Stack gap={3}>
                <Text size={1}>Batch progress: {progress}%</Text>

                <progress
                  value={progress}
                  max={100}
                  style={{ width: "100%" }}
                />

                <Text muted size={1}>
                  {completed} of {files.length} photographs successfully
                  uploaded
                </Text>
              </Stack>
            </Card>
          )}

          {/* Upload button */}
          <Button
            icon={UploadIcon}
            text={
              uploading
                ? "Uploading photographs..."
                : `Upload ${pending} photographs`
            }
            tone="primary"
            disabled={uploading || !selectedCollection || pending === 0}
            onClick={handleUpload}
          />
        </Stack>
      </Box>
    </Box>
  );
}

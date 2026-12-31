import { createImageUrlBuilder } from "@sanity/image-url";
import { projectId, dataset } from "../env";

const builder = createImageUrlBuilder({
  projectId,
  dataset,
});

export function urlFor(source) {
  return builder.image(source);
}

export function thumbnailUrl(image, width = 800) {
  return urlFor(image.asset)
    .width(width)
    .quality(80)
    .fit("max")
    .auto("format")
    .url();
}

export function galleryImageUrl(image, width = 1600) {
  return urlFor(image.asset)
    .width(width)
    .quality(85)
    .fit("max")
    .auto("format")
    .url();
}

export function fullSizeImageUrl(image, width = 3840) {
  return urlFor(image.asset)
    .width(width)
    .quality(95)
    .fit("max")
    .auto("format")
    .url();
}

export function originalImageUrl(image) {
  return image.asset.url;
}

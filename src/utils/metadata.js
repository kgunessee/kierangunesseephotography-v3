function formatShutterSpeed(seconds) {
  const value = Number(seconds);

  if (!Number.isFinite(value) || value <= 0) {
    return null;
  }

  if (value >= 1) {
    return `${Number(value.toFixed(2))}s`;
  }

  const reciprocal = 1 / value;
  const denominator = Math.round(reciprocal);

  if (Math.abs(reciprocal - denominator) < 0.05) {
    return `1/${denominator}s`;
  }

  return `${Number(value.toFixed(4))}s`;
}

function formatManualShutterSpeed(value) {
  if (!value?.trim()) return null;

  const cleaned = value.trim().replace(/s$/i, "");

  if (/^\d+\/\d+$/.test(cleaned)) {
    const [numerator, denominator] = cleaned.split("/").map(Number);

    if (numerator > 0 && denominator > 0) {
      return numerator === 1
        ? `1/${denominator}s`
        : formatShutterSpeed(numerator / denominator);
    }

    return null;
  }

  return formatShutterSpeed(cleaned);
}

function firstText(...values) {
  return (
    values.find((value) => typeof value === "string" && value.trim())?.trim() ??
    null
  );
}

export function getPhotoMetadata(photo) {
  const exif = photo.image?.asset?.metadata?.exif ?? {};

  const manual = photo.manualExif ?? {};

  const dimensions = photo.image?.asset?.metadata?.dimensions;

  const aperture = manual.aperture ?? exif.FNumber;

  const focalLength = manual.focalLength ?? exif.FocalLength;

  const focalLength35mm =
    manual.focalLength35mm ?? exif.FocalLengthIn35mmFormat;

  return {
    cameraMake: firstText(manual.cameraMake, exif.Make),

    cameraModel: firstText(manual.cameraModel, exif.Model),

    lensModel: firstText(manual.lensModel, exif.LensModel),

    aperture: aperture != null ? `f/${aperture}` : null,

    shutterSpeed:
      formatManualShutterSpeed(manual.shutterSpeed) ??
      formatShutterSpeed(exif.ExposureTime),

    iso:
      manual.iso ??
      exif.ISO ??
      exif.ISOSpeedRatings ??
      exif.PhotographicSensitivity ??
      null,

    focalLength: focalLength != null ? `${focalLength}mm` : null,

    focalLength35mm: focalLength35mm != null ? `${focalLength35mm}mm` : null,

    exposureCompensation:
      manual.exposureCompensation ?? exif.ExposureBiasValue ?? null,

    flash:
      manual.flash === "fired"
        ? "Fired"
        : manual.flash === "notFired"
          ? "Did not fire"
          : Number.isInteger(exif.Flash)
            ? exif.Flash & 1
              ? "Fired"
              : "Did not fire"
            : null,

    dateTaken: photo.dateTaken ?? exif.DateTimeOriginal ?? null,

    resolution: dimensions
      ? `${dimensions.width} × ${dimensions.height}`
      : null,

    location: photo.location ?? null,
    country: photo.country ?? null,
    locationUrl: photo.locationUrl ?? null,
  };
}

export function formatIntegrationTime(minutes) {
  if (minutes == null || minutes < 0) return null;

  const total = Math.round(minutes);
  const hours = Math.floor(total / 60);
  const remainingMinutes = total % 60;

  return (
    [
      hours > 0 ? `${hours}h` : null,
      remainingMinutes > 0 ? `${remainingMinutes}m` : null,
    ]
      .filter(Boolean)
      .join(" ") || "0m"
  );
}

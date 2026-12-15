export default function PhotoInfo({ photo }) {
  if (!photo) return null;

  const metadata = photo.metadata ?? {};

  return (
    <div className="space-y-4">
      <h2>{photo.title}</h2>

      <p>{photo.description}</p>
      <p>{photo.location}</p>
      <p>{photo.country}</p>

      {photo.showExif !== false && (
        <div>
          <p>Camera: {metadata.cameraModel}</p>
          <p>Lens: {metadata.lensModel}</p>
          <p>Aperture: {metadata.aperture}</p>
          <p>Shutter Speed: {metadata.shutterSpeed}</p>
          <p>ISO: {metadata.iso}</p>
          <p>Focal Length: {metadata.focalLength}</p>
        </div>
      )}

      <p>Resolution: {metadata.resolution}</p>
      <p>Date Taken: {metadata.dateTaken}</p>

      {photo.locationUrl && (
        <a href={photo.locationUrl} target="_blank" rel="noopener noreferrer">
          View Location
        </a>
      )}
    </div>
  );
}

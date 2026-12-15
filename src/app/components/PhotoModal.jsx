"use client";

import { useEffect, useRef } from "react";
import PhotoInfo from "./PhotoInfo";

export default function PhotoInfoModal({ photo, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (photo && !dialog.open) {
      dialog.showModal();
    }

    if (!photo && dialog.open) {
      dialog.close();
    }
  }, [photo]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-label="Photograph information"
      onKeyDown={(event) => event.stopPropagation()}
      className="m-auto max-h-[85dvh] w-[90%] max-w-lg overflow-y-auto rounded-lg bg-neutral-900 p-6 text-white backdrop:bg-black/60"
    >
      <button
        onClick={() => dialogRef.current.close()}
        className="mb-4 cursor-pointer"
      >
        Close
      </button>

      <PhotoInfo photo={photo} />
    </dialog>
  );
}

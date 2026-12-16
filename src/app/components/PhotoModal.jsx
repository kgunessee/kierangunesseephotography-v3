"use client";

import { useEffect, useRef } from "react";
import PhotoInfo from "./PhotoInfo";

export default function PhotoInfoModal({ photo, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (photo && !dialog.open) {
      dialog.showModal();

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          dialog.classList.add("active");
        });
      });
    }

    if (!photo && dialog.open) {
      dialog.classList.remove("active");
      dialog.close();
    }
  }, [photo]);

  const closeModal = () => {
    const dialog = dialogRef.current;

    dialog.classList.remove("active");

    setTimeout(() => {
      dialog.close();
    }, 250);
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-label="Photograph information"
      onKeyDown={(event) => event.stopPropagation()}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          closeModal();
        }
      }}
      onCancel={(event) => {
        event.preventDefault();
        closeModal();
      }}
      className="photo-info-modal m-auto max-h-[85dvh] w-[90%] max-w-lg overflow-y-auto rounded-lg bg-neutral-900 p-0 text-white backdrop:bg-black/60"
    >
      <div className="p-6">
        <button onClick={closeModal} className="mb-4 cursor-pointer">
          Close
        </button>

        <PhotoInfo photo={photo} />
      </div>
    </dialog>
  );
}

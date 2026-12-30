"use client";

import { useEffect, useRef } from "react";
import { useBackToClose } from "@/utils/useBackToClose";
import PhotoInfo from "./PhotoInfo";
import { ClearSearchIcon } from "@/app/components/Icons";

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

  useBackToClose(Boolean(photo), closeModal);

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
      className="photo-info-modal text-almost-white bg-blue-black relative m-auto h-[95%] w-[95%] overflow-y-auto p-0 backdrop:bg-black/80 lg:h-3/4 lg:w-1/2"
    >
      <div className="p-6">
        <button
          onClick={closeModal}
          className="absolute top-6 right-6 cursor-pointer hover:opacity-80"
        >
          <ClearSearchIcon />
        </button>

        <PhotoInfo photo={photo} />
      </div>
    </dialog>
  );
}

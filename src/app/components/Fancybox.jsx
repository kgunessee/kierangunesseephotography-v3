"use client";

import { useEffect, useRef, useState } from "react";

import { Fancybox as NativeFancybox } from "@fancyapps/ui/dist/fancybox/";
import { useBackToClose } from "@/utils/useBackToClose";
import PhotoInfoModal from "@/app/components/PhotoModal";
import "@fancyapps/ui/dist/fancybox/fancybox.css";
import ChevronRight from "@/app/components/Icons";

export default function Fancybox({ children }) {
  const containerRef = useRef(null);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [viewerOpen, setViewerOpen] = useState(false);

  useBackToClose(viewerOpen, () => NativeFancybox.close());

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    NativeFancybox.bind(container, "[data-fancybox]", {
      on: {
        init: () => setViewerOpen(true),
        close: () => setViewerOpen(false),
      },
      Carousel: {
        Toolbar: {
          items: {
            info: {
              tpl: `
                <button
                  type="button"
                  class="f-button "
                  title="Photograph information"
                  aria-label="Photograph information"
                >
                  <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="M12 11v6"/>
                    <path d="M12 7h.01"/>
                  </svg>
                </button>
              `,

              click: () => {
                const slide = NativeFancybox.getSlide();

                const element = slide?.triggerEl?.closest("[data-photo]");

                const rawData = element?.getAttribute("data-photo");

                if (!rawData) return;

                const photo = JSON.parse(rawData);

                setSelectedPhoto(photo);
              },
            },
          },

          display: {
            left: [],
            middle: [],
            right: ["info", "toggle1to1", "thumbs", "download", "close"],
          },
        },
      },
    });

    return () => {
      NativeFancybox.unbind(container, "[data-fancybox]");
    };
  }, []);

  return (
    <>
      <div ref={containerRef}>{children}</div>

      <PhotoInfoModal
        photo={selectedPhoto}
        onClose={() => setSelectedPhoto(null)}
      />
    </>
  );
}

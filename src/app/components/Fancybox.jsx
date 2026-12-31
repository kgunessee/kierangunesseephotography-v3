"use client";

import { useEffect, useRef, useState } from "react";

import { Fancybox as NativeFancybox } from "@fancyapps/ui/dist/fancybox/";
import { useBackToClose } from "@/utils/useBackToClose";
import { toggleImageBorder } from "@/utils/useImageBorder";
import PhotoInfoModal from "@/app/components/PhotoModal";
import "@fancyapps/ui/dist/fancybox/fancybox.css";
import { useMediaQuery } from "@/utils/useMediaQuery";

const toggleButtons = () => {
  NativeFancybox.getInstance()?.getContainer()?.classList.toggle("ui-hidden");
};

export default function Fancybox({ children }) {
  const containerRef = useRef(null);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [viewerOpen, setViewerOpen] = useState(false);
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  useBackToClose(viewerOpen, () => NativeFancybox.close());

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    NativeFancybox.bind(container, "[data-fancybox]", {
      on: {
        init: () => setViewerOpen(true),
        close: () => setViewerOpen(false),
        backdropClick: () => {
          if (!isDesktop) toggleButtons();
        },
      },
      backdropClick: isDesktop ? "close" : false,
      Carousel: {
        Toolbar: {
          items: {
            border: {
              tpl: `
                <button
                  type="button"
                  class="f-button"
                  title="Toggle border"
                  aria-label="Toggle border"
                >
                  <svg viewBox="0 0 24 24">
                    <rect x="3" y="3" width="18" height="18"/>
                    <rect x="7" y="7" width="10" height="10"/>
                  </svg>
                </button>
              `,

              click: () => toggleImageBorder(),
            },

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
            right: [
              "info",
              "border",
              "toggle1to1",
              "thumbs",
              "download",
              "close",
            ],
          },
        },
        Thumbs: {
          showOnStart: isDesktop,
        },
        // On mobile, tapping the photo hides or shows the buttons
        // instead of zooming in
        ...(!isDesktop && {
          Zoomable: {
            Panzoom: {
              clickAction: () => {
                toggleButtons();

                return false;
              },
            },
          },
        }),
      },
    });

    return () => {
      NativeFancybox.unbind(container, "[data-fancybox]");
    };
  }, [isDesktop]);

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

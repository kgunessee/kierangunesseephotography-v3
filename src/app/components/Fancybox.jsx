"use client";

import { useEffect, useRef } from "react";
import { Fancybox as NativeFancybox } from "@fancyapps/ui/dist/fancybox/";

import "@fancyapps/ui/dist/fancybox/fancybox.css";

export default function Fancybox({ children }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    NativeFancybox.bind(container, "[data-fancybox]", {
      // Custom options will go here later
    });

    return () => {
      NativeFancybox.unbind(container, "[data-fancybox]");
    };
  }, []);

  return <div ref={containerRef}>{children}</div>;
}

"use client";

import { useCallback, useEffect, useId, useRef } from "react";

// While something is open, the back button or back gesture closes it
// instead of leaving the page.
export function useBackToClose(isOpen, onClose) {
  const id = useId();
  const onCloseRef = useRef(onClose);

  // Always call the latest version of onClose
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    if (!isOpen) return;

    // Add an extra history entry for "back" to use up
    window.history.pushState({ overlay: id }, "");

    const handleBack = () => {
      if (window.history.state?.overlay !== id) onCloseRef.current();
    };

    window.addEventListener("popstate", handleBack);

    return () => {
      window.removeEventListener("popstate", handleBack);

      // Closed another way (X, Escape etc.), so remove the extra entry
      if (window.history.state?.overlay === id) window.history.back();
    };
  }, [isOpen, id]);

  // Call this before closing when a link is taking the user to a new page,
  // so the clean up above doesn't cancel the navigation
  return useCallback(() => {
    if (window.history.state?.overlay === id) {
      window.history.replaceState(null, "");
    }
  }, [id]);
}

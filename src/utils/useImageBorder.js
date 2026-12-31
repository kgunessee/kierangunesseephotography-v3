"use client";

import { useSyncExternalStore } from "react";

// One shared on/off value, so the header and Fancybox always agree
let borderOn = false;
const listeners = new Set();

const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const toggleImageBorder = () => {
  borderOn = !borderOn;
  document.body.classList.toggle("image-border-active", borderOn);
  listeners.forEach((listener) => listener());
};

export const useImageBorder = () =>
  useSyncExternalStore(
    subscribe,
    () => borderOn,
    () => false,
  );

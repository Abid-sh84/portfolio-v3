"use client";

import { useSyncExternalStore } from "react";

const query = "(max-width: 900px)";
const subscribe = (onChange) => {
  const media = matchMedia(query);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};

export default function useMobile() {
  return useSyncExternalStore(subscribe, () => matchMedia(query).matches, () => false);
}

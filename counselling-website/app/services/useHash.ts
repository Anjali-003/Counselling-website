"use client";

import { useSyncExternalStore } from "react";

// The URL hash decides which details are open, so links like /services#family keep working.

const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

function subscribe(listener: () => void) {
  listeners.add(listener);
  // next/link changes the hash without a hashchange event, so re-read it after any click.
  const onClick = () => setTimeout(emit);
  window.addEventListener("hashchange", emit);
  window.addEventListener("popstate", emit);
  document.addEventListener("click", onClick);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("hashchange", emit);
    window.removeEventListener("popstate", emit);
    document.removeEventListener("click", onClick);
  };
}

export function useHash() {
  return useSyncExternalStore(
    subscribe,
    () => window.location.hash.slice(1),
    () => "",
  );
}

/** Sets the hash as a normal step in history, so the back button returns to the previous choice. */
export function goToHash(id: string) {
  window.history.pushState(window.history.state, "", `#${id}`);
  emit();
}

/** Removes the hash when details are closed. */
export function clearHash() {
  window.history.replaceState(window.history.state, "", window.location.pathname);
  emit();
}

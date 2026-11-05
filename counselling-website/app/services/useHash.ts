"use client";

import { useSyncExternalStore } from "react";

// The URL hash decides which service is open, so links like /services#family keep working.

const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
let quiet = false;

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

/** Updates the hash without moving the page: for choosing a service from a list already on screen. */
export function selectQuietly(id: string) {
  quiet = true;
  window.history.replaceState(window.history.state, "", `#${id}`);
  emit();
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

/** True once after selectQuietly, so the caller can skip scrolling. */
export function takeQuiet() {
  const was = quiet;
  quiet = false;
  return was;
}

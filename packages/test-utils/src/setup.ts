import { afterEach, beforeEach, vi } from "vitest";

if (typeof globalThis.ResizeObserver === "undefined") {
  class NoopResizeObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  globalThis.ResizeObserver = NoopResizeObserver;
}

const ROOT_ATTRS_TO_RESET: readonly string[] = [
  "dir",
  "data-fluent-theme",
  "lang",
  "style",
  "class",
];

beforeEach(() => {
  if (typeof document === "undefined") {
    return;
  }
  // Clear any DOM nodes leaked by a previous test after its framework afterEach(cleanup) ran.
  document.body.replaceChildren();
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
  if (typeof document === "undefined") {
    return;
  }
  for (const node of document.querySelectorAll("[data-ui-sdk-announcer]")) {
    node.remove();
  }
  for (const attr of ROOT_ATTRS_TO_RESET) {
    document.documentElement.removeAttribute(attr);
    document.body.removeAttribute(attr);
  }
});

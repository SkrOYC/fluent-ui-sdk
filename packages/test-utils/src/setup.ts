import { afterEach } from "vitest";

if (typeof globalThis.ResizeObserver === "undefined") {
  class NoopResizeObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  globalThis.ResizeObserver = NoopResizeObserver;
}

afterEach(() => {
  if (typeof document === "undefined") {
    return;
  }
  for (const node of document.querySelectorAll("[data-ui-sdk-announcer]")) {
    node.remove();
  }
});

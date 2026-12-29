import { afterEach } from "vitest";

afterEach(() => {
  if (typeof document === "undefined") {
    return;
  }
  for (const node of document.querySelectorAll("[data-ui-sdk-announcer]")) {
    node.remove();
  }
});

import { afterEach, describe, expect, it } from "vitest";
import "./index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

afterEach(() => {
  document.body.innerHTML = "";
});

describe("Fluent Web Persona", () => {
  it("registers fluent-persona custom elements with Fluent attributes and presence label", async () => {
    document.body.innerHTML = `
      <fluent-persona name="Ada Lovelace" size="large" text-position="below" presence="available">
        <fluent-persona-avatar>AL</fluent-persona-avatar>
        <fluent-persona-presence></fluent-persona-presence>
        <fluent-persona-primary-text>Ada Lovelace</fluent-persona-primary-text>
        <fluent-persona-secondary-text>Engineer</fluent-persona-secondary-text>
      </fluent-persona>
    `;
    await Promise.resolve();

    const root = asInstance(document.querySelector("fluent-persona"), HTMLElement);
    expect(root.getAttribute("data-fluent")).toBe("persona");
    expect(root.getAttribute("aria-label")).toBe("Ada Lovelace");
    expect(root.getAttribute("data-size")).toBe("large");
    expect(root.getAttribute("data-text-position")).toBe("below");
    expect(root.getAttribute("data-presence")).toBe("available");

    const presence = asInstance(document.querySelector("fluent-persona-presence"), HTMLElement);
    expect(presence.getAttribute("role")).toBe("img");
    expect(presence.getAttribute("aria-label")).toBe("Available");
    expect(presence.getAttribute("data-status")).toBe("available");
  });
});

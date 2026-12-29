import { afterEach, describe, expect, it } from "vitest";
import { render } from "@solidjs/web";
import { flush } from "solid-js";
import {
  Persona,
  PersonaAvatar,
  PersonaPresence,
  PersonaPrimaryText,
  PersonaSecondaryText,
} from "./index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

let dispose: (() => void) | undefined;

afterEach(() => {
  dispose?.();
  dispose = undefined;
  document.body.innerHTML = "";
});

describe("Fluent Solid Persona", () => {
  it("renders Fluent Persona slots, size, textPosition, and presence attributes", () => {
    const container = document.createElement("div");
    document.body.appendChild(container);

    dispose = render(
      () => (
        <Persona name="Ada Lovelace" size="large" textPosition="below" presence="available">
          <PersonaAvatar>AL</PersonaAvatar>
          <PersonaPresence />
          <PersonaPrimaryText>Ada Lovelace</PersonaPrimaryText>
          <PersonaSecondaryText>Engineer</PersonaSecondaryText>
        </Persona>
      ),
      container,
    );
    flush();

    const root = asInstance(container.querySelector('[data-fluent="persona"]'), HTMLElement);
    expect(root.getAttribute("aria-label")).toBe("Ada Lovelace");
    expect(root.getAttribute("data-size")).toBe("large");
    expect(root.getAttribute("data-text-position")).toBe("below");
    expect(root.getAttribute("data-presence")).toBe("available");

    const presence = asInstance(container.querySelector('[role="img"]'), HTMLElement);
    expect(presence.getAttribute("aria-label")).toBe("Available");
    expect(presence.getAttribute("data-status")).toBe("available");
  });
});

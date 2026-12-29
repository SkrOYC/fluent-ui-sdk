import { createAgent } from "@ui-sdk/core/agent";
import { checkServer, mount } from "@ui-sdk/core/testing";
import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import {
  persona,
  type PersonaPresenceStatus,
  type PersonaSize,
  type PersonaTextAlignment,
  type PersonaTextPosition,
} from "./index.js";

globalThis.__UI_SDK_STRICT__ = true;

const MARKUP = `
  <root>
    <avatar>AL</avatar>
    <presence></presence>
    <primary-text>Ada Lovelace</primary-text>
    <secondary-text>Software Engineer</secondary-text>
    <tertiary-text>Available</tertiary-text>
    <quaternary-text>London</quaternary-text>
  </root>
`;

describe("persona primitive", () => {
  it("applies default Fluent Persona attributes and presence status label", () => {
    const view = mount(
      persona,
      { size: "large", presence: "available", name: "Ada Lovelace" },
      MARKUP,
    );
    try {
      expect(view.root.getAttribute("data-fluent")).toBe("persona");
      expect(view.root.getAttribute("data-size")).toBe("large");
      expect(view.root.getAttribute("data-text-position")).toBe("after");
      expect(view.root.getAttribute("data-text-alignment")).toBe("start");
      expect(view.root.getAttribute("data-presence")).toBe("available");

      const presence = view.part("presence");
      expect(presence?.getAttribute("role")).toBe("img");
      expect(presence?.getAttribute("aria-label")).toBe("Available");
      expect(presence?.getAttribute("data-status")).toBe("available");
    } finally {
      view.unmount();
    }
  });

  it("renders cleanly on the server", () => {
    checkServer(persona, { size: "medium", presence: "busy" }, MARKUP);
  });

  it("reflects all variant combinations faithfully into DOM attributes", async () => {
    const sizes: PersonaSize[] = ["extra-small", "small", "medium", "large", "extra-large", "huge"];
    const positions: PersonaTextPosition[] = ["before", "after", "below"];
    const alignments: PersonaTextAlignment[] = ["start", "center"];
    const presences: PersonaPresenceStatus[] = [
      "available",
      "away",
      "busy",
      "do-not-disturb",
      "offline",
      "out-of-office",
      "blocked",
      "unknown",
    ];

    await fc.assert(
      fc.property(
        fc.constantFrom(...sizes),
        fc.constantFrom(...positions),
        fc.constantFrom(...alignments),
        fc.constantFrom(...presences),
        fc.boolean(),
        (size, textPosition, textAlignment, presence, presenceOnly) => {
          const view = mount(
            persona,
            { size, textPosition, textAlignment, presence, presenceOnly },
            MARKUP,
          );
          try {
            expect(view.root.getAttribute("data-size")).toBe(size);
            expect(view.root.getAttribute("data-text-position")).toBe(textPosition);
            expect(view.root.getAttribute("data-text-alignment")).toBe(textAlignment);
            expect(view.root.getAttribute("data-presence")).toBe(presence);
            expect(view.root.hasAttribute("data-presence-only")).toBe(presenceOnly);
          } finally {
            view.unmount();
          }
        },
      ),
    );
  });

  it("exposes read-only agent visibility metadata without throwing", () => {
    const view = mount(persona, {}, MARKUP);
    try {
      const agent = createAgent();
      const snapshot = agent.snapshot();
      expect(Array.isArray(snapshot)).toBe(true);
    } finally {
      view.unmount();
    }
  });

  it("provides fallback aria-label on presence slot when presence is undefined", () => {
    const view = mount(persona, {}, MARKUP);
    try {
      const presence = view.part("presence");
      expect(presence?.getAttribute("role")).toBe("img");
      expect(presence?.getAttribute("aria-label")).toBe("Unknown");
      expect(presence?.getAttribute("data-status")).toBe("unknown");
    } finally {
      view.unmount();
    }
  });
});

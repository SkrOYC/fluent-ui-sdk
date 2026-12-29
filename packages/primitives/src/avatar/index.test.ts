import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import { AVATAR_COLORFUL_PALETTE, resolveAvatarColorfulPalette } from "./index.js";

globalThis.__UI_SDK_STRICT__ = true;

describe("avatar primitive palette resolver", () => {
  it("returns undefined for empty or undefined seeds", () => {
    expect(resolveAvatarColorfulPalette(undefined)).toBeUndefined();
    expect(resolveAvatarColorfulPalette("")).toBeUndefined();
  });

  it("maps every non-empty string deterministically to one of the 24 Fluent palettes", async () => {
    const paletteSet = new Set<string>(AVATAR_COLORFUL_PALETTE);
    expect(AVATAR_COLORFUL_PALETTE).toHaveLength(24);

    await fc.assert(
      fc.property(fc.string({ minLength: 1, maxLength: 80 }), (seed) => {
        const first = resolveAvatarColorfulPalette(seed);
        const second = resolveAvatarColorfulPalette(seed);
        expect(first).toBeDefined();
        expect(first).toBe(second);
        expect(paletteSet.has(first ?? "")).toBe(true);
      }),
    );
  });
});

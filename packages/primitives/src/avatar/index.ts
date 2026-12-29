export const AVATAR_COLORFUL_PALETTE = [
  "dark-red",
  "cranberry",
  "red",
  "pumpkin",
  "peach",
  "marigold",
  "gold",
  "brass",
  "brown",
  "forest",
  "seafoam",
  "dark-green",
  "light-teal",
  "teal",
  "steel",
  "blue",
  "royal-blue",
  "cornflower",
  "navy",
  "lavender",
  "purple",
  "grape",
  "lilac",
  "pink",
] as const;

export type AvatarColorfulPalette = (typeof AVATAR_COLORFUL_PALETTE)[number];

/**
 * Deterministically maps a name or label seed to one of the 24 Fluent 2 colorful avatar palettes.
 */
export function resolveAvatarColorfulPalette(
  seed: string | undefined,
): AvatarColorfulPalette | undefined {
  if (!seed) {
    return undefined;
  }
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) | 0;
  }
  return AVATAR_COLORFUL_PALETTE[Math.abs(hash) % AVATAR_COLORFUL_PALETTE.length];
}

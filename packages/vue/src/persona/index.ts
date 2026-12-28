import { persona } from "@fluent-ui-sdk/primitives/persona";
import { createParts } from "@ui-sdk/vue/primitive";
import type { Component } from "vue";

const parts = createParts(persona, {
  root: "div",
  avatar: "span",
  presence: "span",
  "primary-text": "span",
  "secondary-text": "span",
  "tertiary-text": "span",
  "quaternary-text": "span",
});

export const Persona: Component = parts.Root;
export const PersonaAvatar: Component = parts.Avatar;
export const PersonaPresence: Component = parts.Presence;
export const PersonaPrimaryText: Component = parts.PrimaryText;
export const PersonaSecondaryText: Component = parts.SecondaryText;
export const PersonaTertiaryText: Component = parts.TertiaryText;
export const PersonaQuaternaryText: Component = parts.QuaternaryText;

export type {
  PersonaOptions,
  PersonaPresenceStatus,
  PersonaSize,
  PersonaState,
  PersonaTextAlignment,
  PersonaTextPosition,
} from "@fluent-ui-sdk/primitives/persona";

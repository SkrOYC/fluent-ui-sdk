"use client";

import { persona } from "@fluent-ui-sdk/primitives/persona";
import { createParts } from "@ui-sdk/react/primitive";

const {
  Root: Persona,
  Avatar: PersonaAvatar,
  Presence: PersonaPresence,
  PrimaryText: PersonaPrimaryText,
  SecondaryText: PersonaSecondaryText,
  TertiaryText: PersonaTertiaryText,
  QuaternaryText: PersonaQuaternaryText,
} = createParts(persona, {
  root: "div",
  avatar: "span",
  presence: "span",
  "primary-text": "span",
  "secondary-text": "span",
  "tertiary-text": "span",
  "quaternary-text": "span",
});

export {
  Persona,
  PersonaAvatar,
  PersonaPresence,
  PersonaPrimaryText,
  PersonaQuaternaryText,
  PersonaSecondaryText,
  PersonaTertiaryText,
};
export type {
  PersonaOptions,
  PersonaPresenceStatus,
  PersonaSize,
  PersonaState,
  PersonaTextAlignment,
  PersonaTextPosition,
} from "@fluent-ui-sdk/primitives/persona";

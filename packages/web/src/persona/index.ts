import { persona } from "@fluent-ui-sdk/primitives/persona";
import { createParts } from "@ui-sdk/web";

const parts = createParts(persona, {
  root: "fluent-persona",
  avatar: "fluent-persona-avatar",
  presence: "fluent-persona-presence",
  "primary-text": "fluent-persona-primary-text",
  "secondary-text": "fluent-persona-secondary-text",
  "tertiary-text": "fluent-persona-tertiary-text",
  "quaternary-text": "fluent-persona-quaternary-text",
});

export const Persona = parts.Root;
export const PersonaAvatar = parts.Avatar;
export const PersonaPresence = parts.Presence;
export const PersonaPrimaryText = parts.PrimaryText;
export const PersonaSecondaryText = parts.SecondaryText;
export const PersonaTertiaryText = parts.TertiaryText;
export const PersonaQuaternaryText = parts.QuaternaryText;

export type {
  PersonaOptions,
  PersonaPresenceStatus,
  PersonaSize,
  PersonaState,
  PersonaTextAlignment,
  PersonaTextPosition,
} from "@fluent-ui-sdk/primitives/persona";

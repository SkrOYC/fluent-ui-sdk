import { definePrimitive } from "@ui-sdk/core";

export type PersonaSize = "extra-small" | "small" | "medium" | "large" | "extra-large" | "huge";

export type PersonaTextPosition = "before" | "after" | "below";
export type PersonaTextAlignment = "start" | "center";
export type PersonaPresenceStatus =
  | "available"
  | "away"
  | "busy"
  | "do-not-disturb"
  | "offline"
  | "out-of-office"
  | "blocked"
  | "unknown";

export interface PersonaOptions {
  size?: PersonaSize | undefined;
  textPosition?: PersonaTextPosition | undefined;
  textAlignment?: PersonaTextAlignment | undefined;
  presenceOnly?: boolean | undefined;
  presence?: PersonaPresenceStatus | undefined;
  name?: string | undefined;
}

export interface PersonaState {
  size: PersonaSize;
  textPosition: PersonaTextPosition;
  textAlignment: PersonaTextAlignment;
  presenceOnly: boolean;
  presence: PersonaPresenceStatus | undefined;
  name: string | undefined;
}

const PRESENCE_LABELS: Record<PersonaPresenceStatus, string> = {
  available: "Available",
  away: "Away",
  busy: "Busy",
  "do-not-disturb": "Do not disturb",
  offline: "Offline",
  "out-of-office": "Out of office",
  blocked: "Blocked",
  unknown: "Unknown",
};

export const persona = definePrimitive({
  name: "persona",
  options: {
    size: "string",
    textPosition: "string",
    textAlignment: "string",
    presenceOnly: "boolean",
    presence: "string",
    name: "string",
  },
  controlled: [],
  state: (options: PersonaOptions): PersonaState => ({
    size: options.size ?? "medium",
    textPosition: options.textPosition ?? "after",
    textAlignment: options.textAlignment ?? "start",
    presenceOnly: options.presenceOnly ?? false,
    presence: options.presence,
    name: options.name,
  }),
  sync: (options): Partial<PersonaState> => {
    const next: Partial<PersonaState> = {};
    if (options.size !== undefined) next.size = options.size;
    if (options.textPosition !== undefined) next.textPosition = options.textPosition;
    if (options.textAlignment !== undefined) next.textAlignment = options.textAlignment;
    if (options.presenceOnly !== undefined) next.presenceOnly = options.presenceOnly;
    if (options.presence !== undefined) next.presence = options.presence;
    if (options.name !== undefined) next.name = options.name;
    return next;
  },
  api: () => ({}),
  slots: (slot) => ({
    root: slot({
      attrs: (state) => ({
        "aria-label": state.name,
        "data-fluent": "persona",
        "data-size": state.size,
        "data-text-position": state.textPosition,
        "data-text-alignment": state.textAlignment,
        "data-presence-only": state.presenceOnly ? "" : undefined,
        "data-presence": state.presence,
      }),
    }),
    avatar: slot({
      attrs: () => ({
        "data-fluent": "persona-avatar",
      }),
    }),
    presence: slot({
      attrs: (state) => {
        const status = state.presence ?? "unknown";
        return {
          role: "img",
          "aria-label": PRESENCE_LABELS[status],
          "data-fluent": "persona-presence",
          "data-status": status,
        };
      },
    }),
    "primary-text": slot({
      attrs: () => ({
        "data-fluent": "persona-primary-text",
      }),
    }),
    "secondary-text": slot({
      attrs: () => ({
        "data-fluent": "persona-secondary-text",
      }),
    }),
    "tertiary-text": slot({
      attrs: () => ({
        "data-fluent": "persona-tertiary-text",
      }),
    }),
    "quaternary-text": slot({
      attrs: () => ({
        "data-fluent": "persona-quaternary-text",
      }),
    }),
  }),
  agent: {
    actions: [],
    shown: () => true,
  },
});

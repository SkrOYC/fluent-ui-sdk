import { booleanAttribute, Directive, inject, input } from "@angular/core"
import {
  persona,
  type PersonaPresenceStatus,
  type PersonaSize,
  type PersonaTextAlignment,
  type PersonaTextPosition,
} from "@fluent-ui-sdk/primitives/persona"
import { usePart, usePrimitive } from "@ui-sdk/angular/primitive"

@Directive({
  selector: "[fluentPersona]",
  exportAs: "fluentPersona",
})
export class Persona {
  readonly size = input<PersonaSize>("medium")
  readonly textPosition = input<PersonaTextPosition>("after")
  readonly textAlignment = input<PersonaTextAlignment>("start")
  readonly presenceOnly = input(false, { transform: booleanAttribute })
  readonly presence = input<PersonaPresenceStatus | undefined>(undefined)
  readonly name = input<string | undefined>(undefined)

  readonly handle = usePrimitive(persona, () => ({
    size: this.size(),
    textPosition: this.textPosition(),
    textAlignment: this.textAlignment(),
    presenceOnly: this.presenceOnly(),
    presence: this.presence(),
    name: this.name(),
  }))

  readonly state = usePart(this.handle, "root").state
}

@Directive({
  selector: "[fluentPersonaAvatar]",
  exportAs: "fluentPersonaAvatar",
})
export class PersonaAvatar {
  readonly state = usePart(inject(Persona).handle, "avatar").state
}

@Directive({
  selector: "[fluentPersonaPresence]",
  exportAs: "fluentPersonaPresence",
})
export class PersonaPresence {
  readonly state = usePart(inject(Persona).handle, "presence").state
}

@Directive({
  selector: "[fluentPersonaPrimaryText]",
  exportAs: "fluentPersonaPrimaryText",
})
export class PersonaPrimaryText {
  readonly state = usePart(inject(Persona).handle, "primary-text").state
}

@Directive({
  selector: "[fluentPersonaSecondaryText]",
  exportAs: "fluentPersonaSecondaryText",
})
export class PersonaSecondaryText {
  readonly state = usePart(inject(Persona).handle, "secondary-text").state
}

@Directive({
  selector: "[fluentPersonaTertiaryText]",
  exportAs: "fluentPersonaTertiaryText",
})
export class PersonaTertiaryText {
  readonly state = usePart(inject(Persona).handle, "tertiary-text").state
}

@Directive({
  selector: "[fluentPersonaQuaternaryText]",
  exportAs: "fluentPersonaQuaternaryText",
})
export class PersonaQuaternaryText {
  readonly state = usePart(inject(Persona).handle, "quaternary-text").state
}

export type {
  PersonaOptions,
  PersonaPresenceStatus,
  PersonaSize,
  PersonaState,
  PersonaTextAlignment,
  PersonaTextPosition,
} from "@fluent-ui-sdk/primitives/persona"

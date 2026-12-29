import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { afterEach, describe, expect, it } from "vitest";
import {
  Persona,
  PersonaAvatar,
  PersonaPresence,
  PersonaPrimaryText,
  PersonaSecondaryText,
} from "../../dist/persona/index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

@Component({
  standalone: true,
  imports: [Persona, PersonaAvatar, PersonaPresence, PersonaPrimaryText, PersonaSecondaryText],
  template: `
    <div fluentPersona name="Ada Lovelace" size="large" textPosition="below" presence="available">
      <span fluentPersonaAvatar>AL</span>
      <span fluentPersonaPresence></span>
      <span fluentPersonaPrimaryText>Ada Lovelace</span>
      <span fluentPersonaSecondaryText>Engineer</span>
    </div>
  `,
})
class PersonaHost {}

afterEach(() => {
  TestBed.resetTestingModule();
});

describe("Fluent Angular Persona", () => {
  it("renders Fluent Persona directives with size, textPosition, and presence attributes", () => {
    const fixture = TestBed.createComponent(PersonaHost);
    fixture.detectChanges();

    const host = asInstance(fixture.nativeElement, HTMLElement);
    const root = asInstance(host.querySelector('[data-fluent="persona"]'), HTMLElement);
    expect(root.getAttribute("aria-label")).toBe("Ada Lovelace");
    expect(root.getAttribute("data-size")).toBe("large");
    expect(root.getAttribute("data-text-position")).toBe("below");
    expect(root.getAttribute("data-presence")).toBe("available");

    const presence = asInstance(host.querySelector('[role="img"]'), HTMLElement);
    expect(presence.getAttribute("aria-label")).toBe("Available");
    expect(presence.getAttribute("data-status")).toBe("available");
  });
});

import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { describe, expect, it } from "vitest";
import { createAgent } from "@ui-sdk/core/agent";
import {
  Dropdown,
  DropdownLabel,
  DropdownTrigger,
  DropdownValue,
  DropdownContent,
  DropdownList,
  DropdownOption,
  DropdownOptionText,
} from "../../dist/dropdown/index.js";

(globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true;

@Component({
  standalone: true,
  imports: [
    Dropdown,
    DropdownLabel,
    DropdownTrigger,
    DropdownValue,
    DropdownContent,
    DropdownList,
    DropdownOption,
    DropdownOptionText,
  ],
  template: `
    <div uiSelect defaultValue="cat">
      <div fluentDropdownLabel>Animal</div>
      <button type="button" fluentDropdownTrigger appearance="filled-darker" size="large">
        <span fluentDropdownValue placeholder="Select"></span>
      </button>
      <div fluentDropdownContent>
        <div fluentDropdownList>
          <div fluentDropdownOption value="cat" label="Cat">
            <span fluentDropdownOptionText>Cat</span>
          </div>
          <div fluentDropdownOption value="dog" label="Dog">
            <span fluentDropdownOptionText>Dog</span>
          </div>
        </div>
      </div>
    </div>
  `,
})
class DropdownHost {}

describe("@fluent-ui-sdk/angular/dropdown", () => {
  it("renders Fluent attributes and selects an option via agent", async () => {
    const fixture = TestBed.createComponent(DropdownHost);
    fixture.detectChanges();

    const trigger = fixture.nativeElement.querySelector('[data-fluent="dropdown-trigger"]');
    expect(trigger).not.toBeNull();
    expect(trigger.getAttribute("data-appearance")).toBe("filled-darker");
    expect(trigger.getAttribute("data-size")).toBe("large");

    const agent = createAgent();
    const res = await agent.act({ steps: [{ ref: "Animal", action: "setValue", args: ["dog"] }] });
    expect(res.ok, res.error?.message).toBe(true);
    fixture.detectChanges();
    expect(trigger.textContent).toContain("Dog");
  });
});

import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { describe, expect, it } from "vitest";
import { createAgent } from "@ui-sdk/core/agent";
import {
  Combobox,
  ComboboxLabel,
  ComboboxInput,
  ComboboxTrigger,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxItemText,
} from "../../dist/combobox/index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

@Component({
  standalone: true,
  imports: [
    Combobox,
    ComboboxLabel,
    ComboboxInput,
    ComboboxTrigger,
    ComboboxContent,
    ComboboxList,
    ComboboxItem,
    ComboboxItemText,
  ],
  template: `
    <div uiCombobox defaultValue="apple">
      <div fluentComboboxLabel>Fruit</div>
      <input
        type="text"
        fluentComboboxInput
        appearance="filled-darker"
        size="large"
        placeholder="Search"
      />
      <button type="button" fluentComboboxTrigger>v</button>
      <div fluentComboboxContent>
        <div fluentComboboxList>
          <div fluentComboboxItem value="apple" label="Apple">
            <span fluentComboboxItemText>Apple</span>
          </div>
          <div fluentComboboxItem value="banana" label="Banana">
            <span fluentComboboxItemText>Banana</span>
          </div>
        </div>
      </div>
    </div>
  `,
})
class ComboboxHost {}

describe("@fluent-ui-sdk/angular/combobox", () => {
  it("renders Fluent attributes and selects an option via agent", async () => {
    const fixture = TestBed.createComponent(ComboboxHost);
    fixture.detectChanges();

    const input = asInstance(
      fixture.nativeElement.querySelector('[data-fluent="combobox-input"]'),
      HTMLInputElement,
    );
    expect(input).not.toBeNull();
    expect(input.getAttribute("data-appearance")).toBe("filled-darker");
    expect(input.getAttribute("data-size")).toBe("large");

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Fruit", action: "setValue", args: ["banana"] }],
    });
    expect(res.ok, res.error?.message).toBe(true);
    fixture.detectChanges();
    expect(input.value).toBe("Banana");
  });
});

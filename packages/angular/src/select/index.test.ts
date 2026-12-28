import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { describe, expect, it } from "vitest";
import { createAgent } from "@ui-sdk/core/agent";
import {
  Select,
  SelectLabel,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectList,
  SelectItem,
  SelectItemText,
} from "../../dist/select/index.js";

(globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true;

@Component({
  standalone: true,
  imports: [
    Select,
    SelectLabel,
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectList,
    SelectItem,
    SelectItemText,
  ],
  template: `
    <div uiSelect defaultValue="red">
      <div fluentSelectLabel>Color</div>
      <button type="button" fluentSelectTrigger appearance="filled-darker" size="large">
        <span fluentSelectValue placeholder="Choose"></span>
      </button>
      <div fluentSelectContent>
        <div fluentSelectList>
          <div fluentSelectItem value="red" label="Red">
            <span fluentSelectItemText>Red</span>
          </div>
          <div fluentSelectItem value="blue" label="Blue">
            <span fluentSelectItemText>Blue</span>
          </div>
        </div>
      </div>
    </div>
  `,
})
class SelectHost {}

describe("@fluent-ui-sdk/angular/select", () => {
  it("renders Fluent attributes and selects an option via agent", async () => {
    const fixture = TestBed.createComponent(SelectHost);
    fixture.detectChanges();

    const trigger = fixture.nativeElement.querySelector('[data-fluent="select-trigger"]');
    expect(trigger).not.toBeNull();
    expect(trigger.getAttribute("data-appearance")).toBe("filled-darker");
    expect(trigger.getAttribute("data-size")).toBe("large");
    expect(trigger.textContent).toContain("Red");

    const agent = createAgent();
    const res = await agent.act({ steps: [{ ref: "Color", action: "setValue", args: ["blue"] }] });
    expect(res.ok, res.error?.message).toBe(true);
    fixture.detectChanges();
    expect(trigger.textContent).toContain("Blue");
  });
});

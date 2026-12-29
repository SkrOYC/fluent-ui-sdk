import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { createAgent } from "@ui-sdk/core/agent";
import { describe, expect, it } from "vitest";
import { TagPicker, TagPickerControl } from "../../dist/tag-picker/index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

describe("@fluent-ui-sdk/angular/tag-picker", () => {
  it("renders Fluent tag-picker attributes and updates tags via agent", async () => {
    @Component({
      standalone: true,
      imports: [TagPicker, TagPickerControl],
      template: `
        <div fluentTagPicker [defaultValue]="initial">
          <div
            fluentTagPickerControl
            aria-label="Project tags"
            appearance="filled-darker"
            size="large"
            placeholder="Add tags"
          ></div>
        </div>
      `,
    })
    class Host {
      readonly initial = [{ id: "t1", type: "tag", value: "fluent", label: "Fluent" }];
    }

    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();

    const control = asInstance(
      fixture.nativeElement.querySelector('[data-fluent="tag-picker-control"]'),
      HTMLElement,
    );
    expect(control.getAttribute("data-appearance")).toBe("filled-darker");
    expect(control.getAttribute("data-size")).toBe("large");
    expect(control.textContent).toContain("Fluent");

    const agent = createAgent();
    const res = await agent.act({
      steps: [
        {
          ref: "Project tags",
          action: "insert",
          args: [{ id: "t2", type: "tag", value: "design", label: "Design" }],
        },
      ],
    });
    fixture.detectChanges();
    expect(res.ok).toBe(true);
    expect(control.textContent).toContain("Design");
  });
});

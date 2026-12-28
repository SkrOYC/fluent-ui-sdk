import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "../../dist/agent/index.js";
import { Textarea } from "../../dist/textarea/index.js";
import { asInstance } from "../../test/dom.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

afterEach(() => {
  TestBed.resetTestingModule();
});

describe("@fluent-ui-sdk/angular Textarea", () => {
  it("renders Fluent variants, handles input, and responds to agent setValue", async () => {
    @Component({
      standalone: true,
      imports: [Textarea],
      template: `<textarea
        fluentTextarea
        appearance="filled-darker"
        size="large"
        resize="vertical"
        aria-label="Summary"
      ></textarea>`,
    })
    class Host {}

    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const agent = createAgent();

    const ta = asInstance(fixture.nativeElement.querySelector("textarea"), HTMLTextAreaElement);
    expect(ta.dataset["fluent"]).toBe("textarea");
    expect(ta.dataset["appearance"]).toBe("filled-darker");
    expect(ta.dataset["size"]).toBe("large");
    expect(ta.dataset["resize"]).toBe("vertical");

    ta.value = "Manual edit";
    ta.dispatchEvent(new Event("input", { bubbles: true }));
    expect(ta.value).toBe("Manual edit");

    const result = await agent.act({
      steps: [{ ref: "Summary", action: "setValue", args: ["Agent summary"] }],
    });
    fixture.detectChanges();
    expect(result.ok, result.error?.message).toBe(true);
    expect(ta.value).toBe("Agent summary");
  });
});

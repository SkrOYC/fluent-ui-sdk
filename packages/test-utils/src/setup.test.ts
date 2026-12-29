import { describe, expect, it, vi } from "vitest";

describe("@fluent-ui-sdk/test-utils setup isolation", () => {
  it("seeds DOM nodes, root attributes, fake timers, and spies for teardown verification", () => {
    const leaked = document.createElement("div");
    leaked.id = "leaked-node";
    document.body.append(leaked);

    const announcer = document.createElement("div");
    announcer.setAttribute("data-ui-sdk-announcer", "true");
    document.body.append(announcer);

    document.documentElement.setAttribute("dir", "rtl");
    document.documentElement.setAttribute("data-fluent-theme", "dark");
    document.body.setAttribute("class", "leaked-class");

    vi.useFakeTimers();
    const spy = vi.spyOn(Math, "random").mockReturnValue(0.42);
    expect(Math.random()).toBe(0.42);
    expect(spy).toHaveBeenCalledTimes(1);
    expect(vi.isFakeTimers()).toBe(true);
  });

  it("starts with a clean DOM, cleared root attributes, real timers, and restored mocks", () => {
    expect(document.getElementById("leaked-node")).toBeNull();
    expect(document.querySelector("[data-ui-sdk-announcer]")).toBeNull();
    expect(document.body.children.length).toBe(0);
    expect(document.documentElement.getAttribute("dir")).toBeNull();
    expect(document.documentElement.getAttribute("data-fluent-theme")).toBeNull();
    expect(document.body.getAttribute("class")).toBeNull();
    expect(vi.isFakeTimers()).toBe(false);
    expect(vi.isMockFunction(Math.random)).toBe(false);
    expect(typeof globalThis.ResizeObserver).toBe("function");
  });
});

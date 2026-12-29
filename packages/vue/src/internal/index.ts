import { type Component, defineComponent, h } from "vue";

export function wrapSimple(name: string, Comp: Component, fluentTag: string) {
  return defineComponent({
    name,
    inheritAttrs: false,
    setup(_, { attrs, slots }) {
      return () => h(Comp, { ...attrs, "data-fluent": fluentTag }, slots);
    },
  });
}

export function invokeListener(listener: unknown, ...args: unknown[]): void {
  if (typeof listener === "function") {
    listener(...args);
    return;
  }
  if (Array.isArray(listener)) {
    for (const fn of listener) {
      if (typeof fn === "function") {
        fn(...args);
      }
    }
  }
}

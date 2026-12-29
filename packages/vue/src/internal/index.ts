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

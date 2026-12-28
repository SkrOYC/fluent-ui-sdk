<script lang="ts">
  import { Separator as UiSeparator } from "@ui-sdk/svelte/separator";
  import type { ComponentProps } from "svelte";

  export type DividerAppearance = "default" | "strong" | "subtle" | "brand";
  export type DividerAlignContent = "start" | "center" | "end";

  type UiSeparatorProps = ComponentProps<typeof UiSeparator>;

  export type DividerProps = UiSeparatorProps & {
    appearance?: DividerAppearance;
    alignContent?: DividerAlignContent;
    inset?: boolean;
    vertical?: boolean;
  };

  let {
    appearance = "default",
    alignContent = "center",
    inset = false,
    vertical = false,
    orientation,
    ...rest
  }: DividerProps = $props();

  const resolvedOrientation = $derived(orientation ?? (vertical ? "vertical" : "horizontal"));
</script>

<UiSeparator
  orientation={resolvedOrientation}
  data-fluent="divider"
  data-appearance={appearance}
  data-align-content={alignContent}
  data-inset={inset ? "true" : undefined}
  {...rest}
/>

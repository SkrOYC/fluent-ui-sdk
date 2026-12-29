<script lang="ts">
  import type { ComponentProps } from "svelte";
  import { Toggle as UiToggle } from "@ui-sdk/svelte/toggle";

  export type ToggleButtonAppearance =
    | "secondary"
    | "primary"
    | "outline"
    | "subtle"
    | "transparent";
  export type ToggleButtonSize = "small" | "medium" | "large";
  export type ToggleButtonShape = "rounded" | "circular" | "square";

  type UiToggleProps = ComponentProps<typeof UiToggle>;

  interface Props extends UiToggleProps {
    appearance?: ToggleButtonAppearance;
    size?: ToggleButtonSize;
    shape?: ToggleButtonShape;
    iconOnly?: boolean;
  }

  let {
    appearance = "secondary",
    size = "medium",
    shape = "rounded",
    iconOnly = false,
    pressed = $bindable(),
    children,
    ...rest
  }: Props = $props();
</script>

<UiToggle
  data-fluent="toggle-button"
  data-appearance={appearance}
  data-size={size}
  data-shape={shape}
  data-icon-only={iconOnly ? "true" : undefined}
  bind:pressed
  {...rest}
  {children}
/>

<script lang="ts">
  import { Toast as UiToast } from "@ui-sdk/svelte/toast";
  import type { ComponentProps } from "svelte";

  export type FluentToastAppearance = "default" | "inverted";
  export type FluentToastIntent = "info" | "success" | "warning" | "error";

  type Props = ComponentProps<typeof UiToast> & {
    appearance?: FluentToastAppearance;
    intent?: FluentToastIntent;
  };

  let { appearance = "default", intent, ...rest }: Props = $props();
</script>

<UiToast {...rest} data-fluent="toast" data-appearance={appearance} data-intent={intent} />

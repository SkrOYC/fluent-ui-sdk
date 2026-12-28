<script lang="ts">
  import { MenuSeparator as UiMenuSeparator } from "@ui-sdk/svelte/menu";
  import type { ComponentProps } from "svelte";

  type Props = ComponentProps<typeof UiMenuSeparator>;
  let props: Props = $props();
</script>

<UiMenuSeparator {...props} data-fluent="menu-separator" />

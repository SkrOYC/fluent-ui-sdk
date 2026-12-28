<script lang="ts">
  import { MenuArrow as UiMenuArrow } from "@ui-sdk/svelte/menu";
  import type { ComponentProps } from "svelte";

  type Props = ComponentProps<typeof UiMenuArrow>;
  let props: Props = $props();
</script>

<UiMenuArrow {...props} data-fluent="menu-arrow" />

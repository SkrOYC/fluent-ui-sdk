<script lang="ts">
  import { MenuItem as UiMenuItem } from "@ui-sdk/svelte/menu";
  import type { ComponentProps } from "svelte";

  type Props = ComponentProps<typeof UiMenuItem>;
  let props: Props = $props();
</script>

<UiMenuItem {...props} data-fluent="menu-item" />

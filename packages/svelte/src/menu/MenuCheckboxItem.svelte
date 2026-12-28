<script lang="ts">
  import { MenuCheckboxItem as UiMenuCheckboxItem } from "@ui-sdk/svelte/menu";
  import type { ComponentProps } from "svelte";

  type Props = ComponentProps<typeof UiMenuCheckboxItem>;
  let { checked = $bindable(), ...rest }: Props = $props();
</script>

<UiMenuCheckboxItem bind:checked {...rest} data-fluent="menu-checkbox-item" />

<script lang="ts">
  import { MenuRadioItem as UiMenuRadioItem } from "@ui-sdk/svelte/menu";
  import type { ComponentProps } from "svelte";

  type Props = ComponentProps<typeof UiMenuRadioItem>;
  let props: Props = $props();
</script>

<UiMenuRadioItem {...props} data-fluent="menu-radio-item" />

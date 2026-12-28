<script lang="ts">
  import { MenuShortcut as UiMenuShortcut } from "@ui-sdk/svelte/menu";
  import type { ComponentProps } from "svelte";

  type Props = ComponentProps<typeof UiMenuShortcut>;
  let props: Props = $props();
</script>

<UiMenuShortcut {...props} data-fluent="menu-shortcut" />

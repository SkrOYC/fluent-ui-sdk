<script lang="ts">
  import { MenuSubContent as UiMenuSubContent } from "@ui-sdk/svelte/menu";
  import type { ComponentProps } from "svelte";

  type Props = ComponentProps<typeof UiMenuSubContent>;
  let props: Props = $props();
</script>

<UiMenuSubContent {...props} data-fluent="menu-sub-content" />

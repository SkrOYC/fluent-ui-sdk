<script lang="ts">
  import { MenuGroup as UiMenuGroup } from "@ui-sdk/svelte/menu";
  import type { ComponentProps } from "svelte";

  type Props = ComponentProps<typeof UiMenuGroup>;
  let props: Props = $props();
</script>

<UiMenuGroup {...props} data-fluent="menu-group" />

<script lang="ts">
  import { MenuContent as UiMenuContent } from "@ui-sdk/svelte/menu";
  import type { ComponentProps } from "svelte";

  type Props = ComponentProps<typeof UiMenuContent>;
  let props: Props = $props();
</script>

<UiMenuContent {...props} data-fluent="menu-content" />

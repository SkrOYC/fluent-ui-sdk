<script lang="ts">
  import { MenuSubTrigger as UiMenuSubTrigger } from "@ui-sdk/svelte/menu";
  import type { ComponentProps } from "svelte";

  type Props = ComponentProps<typeof UiMenuSubTrigger>;
  let props: Props = $props();
</script>

<UiMenuSubTrigger {...props} data-fluent="menu-sub-trigger" />

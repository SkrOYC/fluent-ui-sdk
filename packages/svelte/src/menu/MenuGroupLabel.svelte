<script lang="ts">
  import { MenuGroupLabel as UiMenuGroupLabel } from "@ui-sdk/svelte/menu";
  import type { ComponentProps } from "svelte";

  type Props = ComponentProps<typeof UiMenuGroupLabel>;
  let props: Props = $props();
</script>

<UiMenuGroupLabel {...props} data-fluent="menu-group-label" />

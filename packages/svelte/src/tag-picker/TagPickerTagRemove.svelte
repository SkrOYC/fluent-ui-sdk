<script lang="ts">
  import { TokenInputTokenRemove as UiTokenInputTokenRemove } from "@ui-sdk/svelte/token-input";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiTokenInputTokenRemove> = $props();
</script>

<UiTokenInputTokenRemove data-fluent="tag-picker-tag-remove" {...props} />

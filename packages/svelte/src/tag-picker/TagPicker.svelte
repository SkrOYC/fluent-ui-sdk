<script lang="ts">
  import { TokenInput as UiTokenInput } from "@ui-sdk/svelte/token-input";
  import type { ComponentProps } from "svelte";

  let { value = $bindable(), ...rest }: ComponentProps<typeof UiTokenInput> = $props();
</script>

<UiTokenInput bind:value {...rest} />

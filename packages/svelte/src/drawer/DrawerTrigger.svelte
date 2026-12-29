<script lang="ts">
  import { DrawerTrigger as UiDrawerTrigger } from "@ui-sdk/svelte/drawer";
  import type { ComponentProps } from "svelte";
  import { getInlineDrawerContext } from "./inline-context.js";

  export type DrawerTriggerProps = ComponentProps<typeof UiDrawerTrigger>;

  let { children, ...rest }: DrawerTriggerProps = $props();

  const inlineCtx = getInlineDrawerContext();
</script>

{#if inlineCtx?.active}
  <button
    type="button"
    aria-expanded={inlineCtx.open}
    class={typeof rest.class === "string" ? rest.class : undefined}
    onclick={() => inlineCtx.setOpen(!inlineCtx.open)}
  >
    {@render children?.({ open: inlineCtx.open, disabled: Boolean(rest.disabled) })}
  </button>
{:else}
  <UiDrawerTrigger {children} {...rest} />
{/if}

<script lang="ts">
  import { DrawerTrigger as UiDrawerTrigger } from "@ui-sdk/svelte/drawer";
  import type { ComponentProps } from "svelte";
  import {
    getInlineDrawerContext,
    pickSafeButtonAttrs,
    resolveSvelteClass,
  } from "./inline-context.js";

  export type DrawerTriggerProps = ComponentProps<typeof UiDrawerTrigger>;

  let { children, ...rest }: DrawerTriggerProps = $props();

  const inlineCtx = getInlineDrawerContext();
  const safeButtonAttrs = $derived(pickSafeButtonAttrs(rest));
  const triggerState = $derived({
    open: inlineCtx?.open ?? false,
    disabled: Boolean(rest.disabled),
  });
</script>

{#if inlineCtx?.active}
  <button
    type="button"
    {...safeButtonAttrs}
    data-fluent="drawer-trigger"
    data-open={inlineCtx.open ? "" : undefined}
    aria-expanded={inlineCtx.open}
    aria-controls={inlineCtx.contentId}
    class={resolveSvelteClass(rest.class, triggerState)}
    onclick={(event) => {
      rest.onclick?.(event);
      if (!event.defaultPrevented) {
        inlineCtx.setOpen(!inlineCtx.open);
      }
    }}
  >
    {@render children?.(triggerState)}
  </button>
{:else}
  <UiDrawerTrigger {...rest} data-fluent="drawer-trigger" {children} />
{/if}

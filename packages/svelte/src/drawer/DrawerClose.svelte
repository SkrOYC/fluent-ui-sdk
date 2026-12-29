<script lang="ts">
  import { DrawerClose as UiDrawerClose } from "@ui-sdk/svelte/drawer";
  import type { ComponentProps } from "svelte";
  import { getInlineDrawerContext, pickSafeButtonAttrs } from "./inline-context.js";

  export type DrawerCloseProps = ComponentProps<typeof UiDrawerClose>;

  let { children, ...rest }: DrawerCloseProps = $props();

  const inlineCtx = getInlineDrawerContext();
  const safeButtonAttrs = $derived(pickSafeButtonAttrs(rest));
</script>

{#if inlineCtx?.active}
  <button
    type="button"
    {...safeButtonAttrs}
    data-fluent="drawer-close"
    class={typeof rest.class === "string" ? rest.class : undefined}
    onclick={(event) => {
      rest.onclick?.(event);
      if (!event.defaultPrevented) {
        inlineCtx.setOpen(false);
      }
    }}
  >
    {@render children?.({ pending: false, error: undefined })}
  </button>
{:else}
  <UiDrawerClose data-fluent="drawer-close" {children} {...rest} />
{/if}

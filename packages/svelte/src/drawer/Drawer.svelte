<script lang="ts">
  import { Drawer as UiDrawer } from "@ui-sdk/svelte/drawer";
  import type { ComponentProps } from "svelte";
  import { setInlineDrawerContext } from "./inline-context.js";

  export type DrawerType = "overlay" | "inline";
  export type DrawerPosition = "start" | "end" | "bottom" | "top";
  export type DrawerSize = "small" | "medium" | "large" | "full";

  type UiDrawerProps = ComponentProps<typeof UiDrawer>;

  export type DrawerProps = UiDrawerProps & {
    type?: DrawerType;
    position?: DrawerPosition;
  };

  let {
    type = "overlay",
    position = "start",
    modal,
    side,
    open = $bindable(),
    children,
    ...rest
  }: DrawerProps = $props();

  const uid = $props.id();
  let internalOpen = $state(false);
  let initialized = false;

  $effect.pre(() => {
    if (!initialized) {
      initialized = true;
      internalOpen = rest.defaultOpen ?? false;
    }
  });

  const resolvedModal = $derived(modal ?? type === "overlay");
  const resolvedSide = $derived(side ?? position);
  const resolvedOpen = $derived(open ?? internalOpen);

  setInlineDrawerContext({
    get active() {
      return type === "inline";
    },
    get open() {
      return resolvedOpen;
    },
    get side() {
      return resolvedSide;
    },
    titleId: `${uid}-title`,
    descriptionId: `${uid}-description`,
    setOpen(next: boolean) {
      if (open === undefined) {
        internalOpen = next;
      } else {
        open = next;
      }
      let canceled = false;
      rest.onOpenChange?.(next, {
        reason: "imperative",
        source: "programmatic",
        cancel: () => {
          canceled = true;
        },
        get canceled() {
          return canceled;
        },
      });
    },
  });
</script>

{#if type === "inline"}
  {@render children?.()}
{:else}
  <UiDrawer bind:open modal={resolvedModal} side={resolvedSide} {children} {...rest} />
{/if}

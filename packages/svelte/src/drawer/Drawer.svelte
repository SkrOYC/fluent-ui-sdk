<script lang="ts">
  import { Drawer as UiDrawer } from "@ui-sdk/svelte/drawer";
  import { untrack, type ComponentProps } from "svelte";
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
  let internalOpen = $state<boolean | undefined>(undefined);
  let titleCount = $state(0);
  let descriptionCount = $state(0);

  const resolvedModal = $derived(modal ?? type === "overlay");
  const resolvedSide = $derived(side ?? position);
  const resolvedOpen = $derived(open ?? internalOpen ?? rest.defaultOpen ?? false);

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
    get hasTitle() {
      return titleCount > 0;
    },
    get hasDescription() {
      return descriptionCount > 0;
    },
    contentId: `${uid}-content`,
    titleId: `${uid}-title`,
    descriptionId: `${uid}-description`,
    registerTitle() {
      untrack(() => {
        titleCount += 1;
      });
      return () => {
        untrack(() => {
          titleCount = Math.max(0, titleCount - 1);
        });
      };
    },
    registerDescription() {
      untrack(() => {
        descriptionCount += 1;
      });
      return () => {
        untrack(() => {
          descriptionCount = Math.max(0, descriptionCount - 1);
        });
      };
    },
    setOpen(next: boolean) {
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
      if (!canceled) {
        if (open === undefined) {
          internalOpen = next;
        } else {
          open = next;
        }
      }
    },
  });
</script>

{#if type === "inline"}
  {@render children?.()}
{:else}
  <UiDrawer {...rest} bind:open modal={resolvedModal} side={resolvedSide} {children} />
{/if}

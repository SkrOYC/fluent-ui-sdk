<script lang="ts">
  import { Dialog as UiDialog } from "@ui-sdk/svelte/dialog";
  import type { ComponentProps } from "svelte";

  export type DialogModalType = "modal" | "non-modal" | "alert";

  type UiDialogProps = ComponentProps<typeof UiDialog>;

  export type DialogProps = UiDialogProps & {
    modalType?: DialogModalType;
  };

  let {
    modalType = "modal",
    modal,
    dismissible,
    closeOnOutsidePress,
    open = $bindable(),
    ...rest
  }: DialogProps = $props();

  const resolvedModal = $derived(modal ?? modalType !== "non-modal");
  const resolvedDismissible = $derived(dismissible ?? modalType !== "alert");
  const resolvedCloseOnOutsidePress = $derived(
    closeOnOutsidePress ?? modalType === "modal",
  );
</script>

<UiDialog
  bind:open
  modal={resolvedModal}
  dismissible={resolvedDismissible}
  closeOnOutsidePress={resolvedCloseOnOutsidePress}
  {...rest}
/>

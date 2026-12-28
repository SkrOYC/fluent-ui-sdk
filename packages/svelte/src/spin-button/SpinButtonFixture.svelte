<script lang="ts">
  import SpinButton, {
    type SpinButtonAppearance,
    type SpinButtonSize,
  } from "./SpinButton.svelte";
  import SpinButtonGroup from "./SpinButtonGroup.svelte";
  import SpinButtonInput from "./SpinButtonInput.svelte";
  import SpinButtonIncrement from "./SpinButtonIncrement.svelte";
  import SpinButtonDecrement from "./SpinButtonDecrement.svelte";

  let {
    appearance = "outline",
    size = "medium",
    defaultValue = 10,
    onValueChange,
  }: {
    appearance?: SpinButtonAppearance;
    size?: SpinButtonSize;
    defaultValue?: number;
    onValueChange?: (value: number | null) => void;
  } = $props();
</script>

<SpinButton {appearance} {size} {defaultValue} min={0} max={100} step={2} {onValueChange}>
  <SpinButtonGroup>
    <SpinButtonInput aria-label="Quantity" />
    <SpinButtonIncrement>+</SpinButtonIncrement>
    <SpinButtonDecrement>-</SpinButtonDecrement>
  </SpinButtonGroup>
</SpinButton>

<script lang="ts">
  import SpinButton, {
    type SpinButtonAppearance,
    type SpinButtonSize,
  } from "../../src/../src/spin-button/SpinButton.svelte";
  import SpinButtonGroup from "../../src/../src/spin-button/SpinButtonGroup.svelte";
  import SpinButtonInput from "../../src/../src/spin-button/SpinButtonInput.svelte";
  import SpinButtonIncrement from "../../src/../src/spin-button/SpinButtonIncrement.svelte";
  import SpinButtonDecrement from "../../src/../src/spin-button/SpinButtonDecrement.svelte";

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

<script lang="ts">
  import SwatchPicker from "../../src/../src/swatch-picker/SwatchPicker.svelte";
  import SwatchPickerGroup from "../../src/../src/swatch-picker/SwatchPickerGroup.svelte";
  import ColorSwatch from "../../src/../src/swatch-picker/ColorSwatch.svelte";
  import SwatchPickerPreview from "../../src/../src/swatch-picker/SwatchPickerPreview.svelte";
  import SwatchPickerInput from "../../src/../src/swatch-picker/SwatchPickerInput.svelte";

  interface Props {
    label?: string;
    size?: "extra-small" | "small" | "medium" | "large";
    shape?: "square" | "rounded" | "circular";
  }

  let { label = "Theme color", size = "large", shape = "circular" }: Props = $props();
</script>

<SwatchPicker aria-label={label} defaultValue="#0f6cbd" {size} {shape}>
  <SwatchPickerPreview />
  <SwatchPickerGroup>
    <ColorSwatch value="#0f6cbd" aria-label="Blue" />
    <ColorSwatch value="#c50f1f" aria-label="Red" />
    <ColorSwatch value="#107c10" aria-label="Green" />
  </SwatchPickerGroup>
  <SwatchPickerInput aria-label="Hex value" />
</SwatchPicker>

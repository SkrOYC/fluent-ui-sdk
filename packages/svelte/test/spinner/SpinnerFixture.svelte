<script lang="ts">
  import {
    Spinner,
    SpinnerLabel,
    SpinnerTrack,
    type SpinnerAppearance,
    type SpinnerLabelPosition,
    type SpinnerSize,
  } from "../../src/../src/spinner/index.js";

  interface Props {
    appearance?: SpinnerAppearance;
    size?: SpinnerSize;
    labelPosition?: SpinnerLabelPosition;
  }

  let {
    appearance = "inverted",
    size = "large",
    labelPosition = "below",
  }: Props = $props();
</script>

<Spinner {appearance} {size} {labelPosition}>
  <SpinnerTrack />
  <SpinnerLabel>Loading data</SpinnerLabel>
</Spinner>

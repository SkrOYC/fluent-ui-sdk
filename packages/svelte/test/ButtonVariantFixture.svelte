<script lang="ts">
  import {
    Button,
    type ButtonAppearance,
    type ButtonShape,
    type ButtonSize,
  } from "../src/button/index.js";

  interface Props {
    appearance: ButtonAppearance;
    size: ButtonSize;
    shape: ButtonShape;
  }

  let { appearance, size, shape }: Props = $props();
</script>

<Button {appearance} {size} {shape}>Action</Button>

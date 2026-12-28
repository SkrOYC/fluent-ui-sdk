<script lang="ts">
  import { Radio, RadioGroup, RadioIndicator } from "../../src/../src/radio-group/index.js";
  let value = $state<string | null>("light");
</script>

<RadioGroup aria-label="Theme" layout="horizontal" bind:value>
  <Radio value="light" aria-label="Light">
    <RadioIndicator />
  </Radio>
  <Radio value="dark" aria-label="Dark">
    <RadioIndicator />
  </Radio>
</RadioGroup>
<output data-testid="val">{value}</output>

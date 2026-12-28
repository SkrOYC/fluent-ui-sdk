<script lang="ts">
  import {
    Select,
    SelectLabel,
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectList,
    SelectItem,
    SelectItemText,
  } from "../../src/../src/select/index.js";
</script>

<Select
  defaultValue="red"
  items={[
    { value: "red", label: "Red" },
    { value: "blue", label: "Blue" },
  ]}
>
  <SelectLabel>Color</SelectLabel>
  <SelectTrigger appearance="filled-darker" size="large">
    <SelectValue placeholder="Choose" />
  </SelectTrigger>
  <SelectContent>
    <SelectList>
      <SelectItem value="red" label="Red">
        <SelectItemText>Red</SelectItemText>
      </SelectItem>
      <SelectItem value="blue" label="Blue">
        <SelectItemText>Blue</SelectItemText>
      </SelectItem>
    </SelectList>
  </SelectContent>
</Select>

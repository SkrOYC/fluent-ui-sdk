<script lang="ts">
  import {
    Combobox,
    ComboboxLabel,
    ComboboxInput,
    ComboboxTrigger,
    ComboboxContent,
    ComboboxList,
    ComboboxItem,
    ComboboxItemText,
  } from "../../src/../src/combobox/index.js";
</script>

<Combobox
  defaultValue="apple"
  items={[
    { value: "apple", label: "Apple" },
    { value: "banana", label: "Banana" },
  ]}
>
  <ComboboxLabel>Fruit</ComboboxLabel>
  <ComboboxInput appearance="filled-darker" size="large" placeholder="Search" />
  <ComboboxTrigger>v</ComboboxTrigger>
  <ComboboxContent>
    <ComboboxList>
      <ComboboxItem value="apple" label="Apple">
        <ComboboxItemText>Apple</ComboboxItemText>
      </ComboboxItem>
      <ComboboxItem value="banana" label="Banana">
        <ComboboxItemText>Banana</ComboboxItemText>
      </ComboboxItem>
    </ComboboxList>
  </ComboboxContent>
</Combobox>

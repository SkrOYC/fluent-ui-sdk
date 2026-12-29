<script lang="ts">
  import {
    Dropdown,
    DropdownLabel,
    DropdownTrigger,
    DropdownValue,
    DropdownContent,
    DropdownList,
    DropdownOption,
    DropdownOptionText,
  } from "../../src/../src/dropdown/index.js";
</script>

<Dropdown
  defaultValue="cat"
  items={[
    { value: "cat", label: "Cat" },
    { value: "dog", label: "Dog" },
  ]}
>
  <DropdownLabel>Animal</DropdownLabel>
  <DropdownTrigger appearance="filled-darker" size="large">
    <DropdownValue placeholder="Select" />
  </DropdownTrigger>
  <DropdownContent>
    <DropdownList>
      <DropdownOption value="cat" label="Cat">
        <DropdownOptionText>Cat</DropdownOptionText>
      </DropdownOption>
      <DropdownOption value="dog" label="Dog">
        <DropdownOptionText>Dog</DropdownOptionText>
      </DropdownOption>
    </DropdownList>
  </DropdownContent>
</Dropdown>

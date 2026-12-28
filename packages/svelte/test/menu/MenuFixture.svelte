<script lang="ts">
  import {
    Menu,
    MenuCheckboxItem,
    MenuContent,
    MenuGroup,
    MenuGroupLabel,
    MenuItem,
    MenuSeparator,
    MenuShortcut,
    MenuTrigger,
  } from "../../src/../src/menu/index.js";

  let { onSelect }: { onSelect?: (value: string) => void } = $props();
  let autoSave = $state(false);
</script>

<Menu>
  <MenuTrigger>File</MenuTrigger>
  <MenuContent>
    <MenuGroup>
      <MenuGroupLabel>Document</MenuGroupLabel>
      <MenuItem value="new" shortcut="mod+n" onSelect={() => onSelect?.("new")}>
        New file
        <MenuShortcut />
      </MenuItem>
    </MenuGroup>
    <MenuSeparator />
    <MenuCheckboxItem value="autosave" bind:checked={autoSave}>
      Auto save
    </MenuCheckboxItem>
  </MenuContent>
</Menu>

<script lang="ts">
  import TagPicker from "../../src/../src/tag-picker/TagPicker.svelte";
  import TagPickerControl from "../../src/../src/tag-picker/TagPickerControl.svelte";
</script>

<TagPicker defaultValue={[{ id: "t1", type: "tag", value: "fluent", label: "Fluent" }]}>
  <TagPickerControl
    aria-label="Project tags"
    appearance="filled-darker"
    size="large"
    placeholder="Add tags"
  />
</TagPicker>

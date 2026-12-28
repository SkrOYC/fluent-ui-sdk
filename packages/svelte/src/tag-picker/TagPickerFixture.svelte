<script lang="ts">
  import TagPicker from "./TagPicker.svelte";
  import TagPickerControl from "./TagPickerControl.svelte";
</script>

<TagPicker defaultValue={[{ id: "t1", type: "tag", value: "fluent", label: "Fluent" }]}>
  <TagPickerControl
    aria-label="Project tags"
    appearance="filled-darker"
    size="large"
    placeholder="Add tags"
  />
</TagPicker>

<script lang="ts">
  import { Field as UiField } from "@ui-sdk/svelte/field";
  import type { ComponentProps } from "svelte";

  export type FieldOrientation = "vertical" | "horizontal";
  export type FieldSize = "small" | "medium" | "large";
  export type FieldValidationState = "error" | "warning" | "success" | "none";

  type UiFieldProps = ComponentProps<typeof UiField>;

  export type FieldProps = UiFieldProps & {
    orientation?: FieldOrientation;
    size?: FieldSize;
    validationState?: FieldValidationState;
  };

  let {
    orientation = "vertical",
    size = "medium",
    validationState = "none",
    ...rest
  }: FieldProps = $props();
</script>

<UiField
  data-fluent="field"
  data-orientation={orientation}
  data-size={size}
  data-validation-state={validationState}
  {...rest}
/>

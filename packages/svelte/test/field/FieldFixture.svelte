<script lang="ts">
  import { Input } from "../../src/input/index.js";
  import { Field, FieldDescription, FieldError, FieldLabel } from "../../src/../src/field/index.js";
</script>

<Field orientation="horizontal" size="large" validationState="error" invalid>
  <FieldLabel>Work email</FieldLabel>
  <Input />
  <FieldDescription>Use your company address</FieldDescription>
  <FieldError>Email is required</FieldError>
</Field>

<script lang="ts">
  import { Input } from "../input/index.js";
  import { Field, FieldDescription, FieldError, FieldLabel } from "./index.js";
</script>

<Field orientation="horizontal" size="large" validationState="error" invalid>
  <FieldLabel>Work email</FieldLabel>
  <Input />
  <FieldDescription>Use your company address</FieldDescription>
  <FieldError>Email is required</FieldError>
</Field>

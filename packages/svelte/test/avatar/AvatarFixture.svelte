<script lang="ts">
  import { Avatar, AvatarFallback, AvatarImage } from "../../src/../src/avatar/index.js";
</script>

<Avatar size={48} shape="square" color="brand" active="active" aria-label="Ada Lovelace">
  <AvatarImage src="https://example.invalid/ada.png" alt="Ada Lovelace" />
  <AvatarFallback>AL</AvatarFallback>
</Avatar>

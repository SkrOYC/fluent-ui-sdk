<script lang="ts">
  import { Link, type LinkAppearance } from "../../src/../src/link/index.js";

  interface Props {
    appearance?: LinkAppearance;
    inline?: boolean;
    onclick?: () => void;
  }

  let { appearance = "subtle", inline = true, onclick }: Props = $props();
</script>

<Link {appearance} {inline} {onclick}>Learn more</Link>

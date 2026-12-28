<script lang="ts">
  import {
    Badge,
    BadgeIcon,
    type BadgeAppearance,
    type BadgeColor,
    type BadgeIconPosition,
    type BadgeShape,
    type BadgeSize,
  } from "../../src/../src/badge/index.js";

  interface Props {
    appearance?: BadgeAppearance;
    color?: BadgeColor;
    shape?: BadgeShape;
    size?: BadgeSize;
    iconPosition?: BadgeIconPosition;
  }

  let {
    appearance = "tint",
    color = "success",
    shape = "rounded",
    size = "large",
    iconPosition = "after",
  }: Props = $props();
</script>

<Badge {appearance} {color} {shape} {size} {iconPosition}>
  <BadgeIcon>*</BadgeIcon>
  Active
</Badge>

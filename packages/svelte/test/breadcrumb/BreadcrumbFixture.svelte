<script lang="ts">
  import {
    Breadcrumb,
    BreadcrumbButton,
    BreadcrumbDivider,
    BreadcrumbItem,
    BreadcrumbList,
  } from "../../src/../src/breadcrumb/index.js";
</script>

<Breadcrumb size="large" focusMode="arrow" label="Path">
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbButton type="button">Home</BreadcrumbButton>
    </BreadcrumbItem>
    <BreadcrumbDivider>/</BreadcrumbDivider>
    <BreadcrumbItem>
      <BreadcrumbButton type="button" current>Settings</BreadcrumbButton>
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>

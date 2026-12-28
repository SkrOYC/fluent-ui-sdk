<script lang="ts">
  import { Tabs, TabsList, TabsPanel, TabsTab } from "../../src/../src/tabs/index.js";

  let value = $state<string | null>("overview");
</script>

<Tabs bind:value appearance="subtle" size="large">
  <TabsList>
    <TabsTab value="overview">Overview</TabsTab>
    <TabsTab value="settings">Settings</TabsTab>
  </TabsList>
  <TabsPanel value="overview">Overview content</TabsPanel>
  <TabsPanel value="settings">Settings content</TabsPanel>
</Tabs>
<output data-testid="selected-tab">{value}</output>

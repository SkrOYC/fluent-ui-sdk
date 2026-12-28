<script lang="ts">
  import {
    DataGrid,
    DataGridBody,
    DataGridCell,
    DataGridHeader,
    DataGridHeaderCell,
    DataGridRow,
  } from "../../src/../src/data-grid/index.js";
</script>

<DataGrid label="Team" sortable selectionMode="multiselect" size="small">
  <DataGridHeader>
    <DataGridRow header>
      <DataGridHeaderCell value="name">Name</DataGridHeaderCell>
      <DataGridHeaderCell value="role">Role</DataGridHeaderCell>
    </DataGridRow>
  </DataGridHeader>
  <DataGridBody>
    <DataGridRow value="r1">
      <DataGridCell>Ada Lovelace</DataGridCell>
      <DataGridCell>Engineer</DataGridCell>
    </DataGridRow>
    <DataGridRow value="r2">
      <DataGridCell>Alan Turing</DataGridCell>
      <DataGridCell>Researcher</DataGridCell>
    </DataGridRow>
  </DataGridBody>
</DataGrid>

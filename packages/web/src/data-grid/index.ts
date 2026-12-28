import { dataGrid } from "@fluent-ui-sdk/primitives/data-grid";
import { createParts } from "@ui-sdk/web";

const parts = createParts(dataGrid, {
  root: "fluent-data-grid",
  header: "fluent-data-grid-header",
  body: "fluent-data-grid-body",
  row: "fluent-data-grid-row",
  "header-cell": "fluent-data-grid-header-cell",
  cell: "fluent-data-grid-cell",
  "selection-cell": "fluent-data-grid-selection-cell",
});

export const DataGrid = parts.Root;
export const DataGridHeader = parts.Header;
export const DataGridBody = parts.Body;
export const DataGridRow = parts.Row;
export const DataGridHeaderCell = parts.HeaderCell;
export const DataGridCell = parts.Cell;
export const DataGridSelectionCell = parts.SelectionCell;

export type {
  DataGridCellProps,
  DataGridChangeReason,
  DataGridHeaderCellProps,
  DataGridOptions,
  DataGridRowProps,
  DataGridSelectionCellProps,
  DataGridSelectionMode,
  DataGridSize,
  DataGridSortDirection,
  DataGridState,
} from "@fluent-ui-sdk/primitives/data-grid";

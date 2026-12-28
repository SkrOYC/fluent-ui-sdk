import { dataGrid } from "@fluent-ui-sdk/primitives/data-grid";
import { createParts } from "@ui-sdk/vue/primitive";
import type { Component } from "vue";

const parts = createParts(dataGrid, {
  root: "div",
  header: "div",
  body: "div",
  row: "div",
  "header-cell": "div",
  cell: "div",
  "selection-cell": "div",
});

export const DataGrid: Component = parts.Root;
export const DataGridHeader: Component = parts.Header;
export const DataGridBody: Component = parts.Body;
export const DataGridRow: Component = parts.Row;
export const DataGridHeaderCell: Component = parts.HeaderCell;
export const DataGridCell: Component = parts.Cell;
export const DataGridSelectionCell: Component = parts.SelectionCell;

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

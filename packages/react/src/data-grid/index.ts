"use client";

import { dataGrid } from "@fluent-ui-sdk/primitives/data-grid";
import { createParts } from "@ui-sdk/react/primitive";

const {
  Root: DataGrid,
  Header: DataGridHeader,
  Body: DataGridBody,
  Row: DataGridRow,
  HeaderCell: DataGridHeaderCell,
  Cell: DataGridCell,
  SelectionCell: DataGridSelectionCell,
} = createParts(dataGrid, {
  root: "div",
  header: "div",
  body: "div",
  row: "div",
  "header-cell": "div",
  cell: "div",
  "selection-cell": "div",
});

export {
  DataGrid,
  DataGridBody,
  DataGridCell,
  DataGridHeader,
  DataGridHeaderCell,
  DataGridRow,
  DataGridSelectionCell,
};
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

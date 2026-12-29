import { createChange, definePrimitive, type ChangeDetails } from "@ui-sdk/core";

export type DataGridSize = "extra-small" | "small" | "medium";
export type DataGridSelectionMode = "none" | "single" | "multiselect";
export type DataGridSortDirection = "ascending" | "descending" | "none";
export type DataGridChangeReason =
  | "sort"
  | "toggle-row"
  | "select-row"
  | "deselect-row"
  | "clear-selection";

export interface DataGridOptions {
  size?: DataGridSize | undefined;
  selectionMode?: DataGridSelectionMode | undefined;
  sortable?: boolean | undefined;
  sortColumn?: string | undefined;
  defaultSortColumn?: string | undefined;
  sortDirection?: DataGridSortDirection | undefined;
  defaultSortDirection?: DataGridSortDirection | undefined;
  onSortColumnChange?: (column: string, details: ChangeDetails<DataGridChangeReason>) => void;
  onSortDirectionChange?: (
    direction: DataGridSortDirection,
    details: ChangeDetails<DataGridChangeReason>,
  ) => void;
  selectedRows?: readonly string[] | undefined;
  defaultSelectedRows?: readonly string[] | undefined;
  onSelectedRowsChange?: (
    rows: readonly string[],
    details: ChangeDetails<DataGridChangeReason>,
  ) => void;
  subtleSelection?: boolean | undefined;
  resizableColumns?: boolean | undefined;
  label?: string | undefined;
}

export interface DataGridState {
  size: DataGridSize;
  selectionMode: DataGridSelectionMode;
  sortable: boolean;
  sortColumn: string;
  sortDirection: DataGridSortDirection;
  selectedRows: readonly string[];
  subtleSelection: boolean;
  resizableColumns: boolean;
  label: string;
}

export interface DataGridRowProps {
  /** Unique row identifier (also acts as the `@ui-sdk` part key). */
  value?: string | undefined;
  header?: boolean | undefined;
  disabled?: boolean | undefined;
}

export interface DataGridHeaderCellProps {
  /** Unique column identifier (also acts as the `@ui-sdk` part key). */
  value?: string | undefined;
  sortable?: boolean | undefined;
}

export interface DataGridCellProps {
  focusable?: boolean | undefined;
}

export interface DataGridSelectionCellProps {
  /** Row identifier whose selection state this cell reflects. */
  value?: string | undefined;
  disabled?: boolean | undefined;
}

function parseRowListAttribute(attribute: string | null): readonly string[] | undefined {
  if (attribute === null) {
    return undefined;
  }
  return attribute
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function normalizeSelectedRows(
  rows: readonly string[],
  selectionMode: DataGridSelectionMode,
): readonly string[] {
  if (selectionMode === "none") {
    return [];
  }
  const seen = new Set<string>();
  const deduped: string[] = [];
  for (const row of rows) {
    if (row && !seen.has(row)) {
      seen.add(row);
      deduped.push(row);
    }
  }
  if (selectionMode === "single") {
    return deduped.slice(0, 1);
  }
  return deduped;
}

export const dataGrid = definePrimitive({
  name: "data-grid",
  options: {
    size: "string",
    selectionMode: "string",
    sortable: "boolean",
    sortColumn: "string",
    defaultSortColumn: "string",
    sortDirection: "string",
    defaultSortDirection: "string",
    onSortColumnChange: "callback",
    onSortDirectionChange: "callback",
    selectedRows: parseRowListAttribute,
    defaultSelectedRows: parseRowListAttribute,
    onSelectedRowsChange: "callback",
    subtleSelection: "boolean",
    resizableColumns: "boolean",
    label: "string",
  },
  controlled: ["sortColumn", "sortDirection", "selectedRows"],
  state: (options: DataGridOptions): DataGridState => {
    const selectionMode = options.selectionMode ?? "none";
    return {
      size: options.size ?? "medium",
      selectionMode,
      sortable: options.sortable ?? false,
      sortColumn: options.sortColumn ?? options.defaultSortColumn ?? "",
      sortDirection: options.sortDirection ?? options.defaultSortDirection ?? "none",
      selectedRows: normalizeSelectedRows(
        options.selectedRows ?? options.defaultSelectedRows ?? [],
        selectionMode,
      ),
      subtleSelection: options.subtleSelection ?? false,
      resizableColumns: options.resizableColumns ?? false,
      label: options.label ?? "Data grid",
    };
  },
  sync: (options): Partial<DataGridState> => {
    const next: Partial<DataGridState> = {};
    if (options.size !== undefined) next.size = options.size;
    if (options.selectionMode !== undefined) {
      next.selectionMode = options.selectionMode;
      if (options.selectionMode === "none") {
        next.selectedRows = [];
      }
    }
    if (options.sortable !== undefined) next.sortable = options.sortable;
    if (options.sortColumn !== undefined) next.sortColumn = options.sortColumn;
    if (options.sortDirection !== undefined) next.sortDirection = options.sortDirection;
    if (options.selectedRows !== undefined) {
      next.selectedRows = normalizeSelectedRows(
        options.selectedRows,
        options.selectionMode ?? "multiselect",
      );
    }
    if (options.subtleSelection !== undefined) next.subtleSelection = options.subtleSelection;
    if (options.resizableColumns !== undefined) next.resizableColumns = options.resizableColumns;
    if (options.label !== undefined) next.label = options.label;
    return next;
  },
  api: (context) => {
    const change = createChange(context);

    const applySort = (
      columnId: string,
      direction: DataGridSortDirection | undefined,
      event: Event | undefined,
      allowUnsortableGrid: boolean,
    ): boolean => {
      const current = context.store.get();
      if (!columnId || (!allowUnsortableGrid && !current.sortable)) {
        return false;
      }
      const nextDirection: DataGridSortDirection =
        direction ??
        (current.sortColumn === columnId
          ? current.sortDirection === "ascending"
            ? "descending"
            : "ascending"
          : "ascending");

      if (current.sortColumn === columnId && current.sortDirection === nextDirection) {
        return false;
      }

      const prevColumn = current.sortColumn;
      const colNeedsChange = prevColumn !== columnId;
      if (colNeedsChange) {
        const colChanged = change("sortColumn", columnId, { reason: "sort", event });
        if (!colChanged) {
          return false;
        }
      }

      const dirNeedsChange = current.sortDirection !== nextDirection;
      if (dirNeedsChange) {
        const dirChanged = change("sortDirection", nextDirection, { reason: "sort", event });
        if (!dirChanged) {
          if (colNeedsChange && context.store.get().sortColumn === columnId) {
            context.store.set({ sortColumn: prevColumn });
          }
          return false;
        }
      }

      return true;
    };

    const sortBy = (columnId: string, direction?: DataGridSortDirection, event?: Event): boolean =>
      applySort(columnId, direction, event, false);

    const selectRow = (rowId: string, event?: Event): boolean => {
      const current = context.store.get();
      if (!rowId || current.selectionMode === "none") {
        return false;
      }
      const effectiveRows = normalizeSelectedRows(current.selectedRows, current.selectionMode);
      if (effectiveRows.includes(rowId)) {
        return false;
      }
      const nextRows = current.selectionMode === "single" ? [rowId] : [...effectiveRows, rowId];
      return change("selectedRows", nextRows, { reason: "select-row", event });
    };

    const deselectRow = (rowId: string, event?: Event): boolean => {
      const current = context.store.get();
      if (!rowId || current.selectionMode === "none") {
        return false;
      }
      const effectiveRows = normalizeSelectedRows(current.selectedRows, current.selectionMode);
      if (!effectiveRows.includes(rowId)) {
        return false;
      }
      const nextRows = effectiveRows.filter((id) => id !== rowId);
      return change("selectedRows", nextRows, { reason: "deselect-row", event });
    };

    const toggleRow = (rowId: string, event?: Event): boolean => {
      const current = context.store.get();
      if (!rowId || current.selectionMode === "none") {
        return false;
      }
      const effectiveRows = normalizeSelectedRows(current.selectedRows, current.selectionMode);
      const exists = effectiveRows.includes(rowId);
      const nextRows =
        current.selectionMode === "single"
          ? exists
            ? []
            : [rowId]
          : exists
            ? effectiveRows.filter((id) => id !== rowId)
            : [...effectiveRows, rowId];
      return change("selectedRows", nextRows, { reason: "toggle-row", event });
    };

    const clearSelection = (event?: Event): boolean => {
      const current = context.store.get();
      if (current.selectedRows.length === 0) {
        return false;
      }
      return change("selectedRows", [], { reason: "clear-selection", event });
    };

    return {
      sortBy,
      selectRow,
      deselectRow,
      toggleRow,
      clearSelection,
      sortHeaderColumn: (columnId: string, direction?: DataGridSortDirection, event?: Event) =>
        applySort(columnId, direction, event, true),
    };
  },
  slots: (slot) => ({
    root: slot({
      attrs: (state) => ({
        role: "grid",
        "aria-label": state.label,
        "aria-multiselectable": state.selectionMode === "multiselect" ? "true" : undefined,
        "data-fluent": "data-grid",
        "data-size": state.size,
        "data-selection-mode": state.selectionMode,
        "data-sortable": state.sortable ? "" : undefined,
        "data-subtle-selection": state.subtleSelection ? "" : undefined,
        "data-resizable-columns": state.resizableColumns ? "" : undefined,
      }),
    }),
    header: slot({
      attrs: () => ({
        role: "rowgroup",
        "data-fluent": "data-grid-header",
      }),
    }),
    body: slot({
      attrs: () => ({
        role: "rowgroup",
        "data-fluent": "data-grid-body",
      }),
    }),
    row: slot<DataGridRowProps>({
      props: {
        value: "string",
        header: "boolean",
        disabled: "boolean",
      },
      attrs: (state, { props }) => {
        const selectable = !props.header && state.selectionMode !== "none" && Boolean(props.value);
        const effectiveRows = normalizeSelectedRows(state.selectedRows, state.selectionMode);
        const selected = selectable && props.value ? effectiveRows.includes(props.value) : false;
        return {
          role: "row",
          "aria-selected": selectable ? String(selected) : undefined,
          "aria-disabled": props.disabled ? "true" : undefined,
          "data-fluent": "data-grid-row",
          "data-selected": selected ? "" : undefined,
          "data-disabled": props.disabled ? "" : undefined,
          "data-header": props.header ? "" : undefined,
        };
      },
      press: ({ api, store, props }, event) => {
        if (
          props.header ||
          props.disabled ||
          !props.value ||
          store.get().selectionMode === "none"
        ) {
          return;
        }
        api.toggleRow(props.value, event);
      },
    }),
    "header-cell": slot<DataGridHeaderCellProps>({
      props: {
        value: "string",
        sortable: "boolean",
      },
      attrs: (state, { props }) => {
        const isSortable = (props.sortable ?? state.sortable) && Boolean(props.value);
        const activeSort =
          isSortable && state.sortColumn === props.value ? state.sortDirection : "none";
        return {
          role: "columnheader",
          "aria-sort": isSortable ? activeSort : undefined,
          tabindex: isSortable ? "0" : undefined,
          "data-fluent": "data-grid-header-cell",
          "data-sortable": isSortable ? "" : undefined,
          "data-sort-direction": isSortable ? activeSort : undefined,
        };
      },
      press: ({ api, store, props }, event) => {
        const isSortable = props.sortable ?? store.get().sortable;
        if (!isSortable || !props.value) {
          return;
        }
        api.sortHeaderColumn(props.value, undefined, event);
      },
    }),
    cell: slot<DataGridCellProps>({
      props: {
        focusable: "boolean",
      },
      attrs: (_state, { props }) => ({
        role: "gridcell",
        tabindex: props.focusable ? "0" : undefined,
        "data-fluent": "data-grid-cell",
      }),
    }),
    "selection-cell": slot<DataGridSelectionCellProps>({
      props: {
        value: "string",
        disabled: "boolean",
      },
      attrs: (state, { props }) => {
        const effectiveRows = normalizeSelectedRows(state.selectedRows, state.selectionMode);
        const selected =
          state.selectionMode !== "none" &&
          Boolean(props.value && effectiveRows.includes(props.value));
        return {
          role: "gridcell",
          "data-fluent": "data-grid-selection-cell",
          "data-selected": selected ? "" : undefined,
          "data-disabled": props.disabled ? "" : undefined,
        };
      },
    }),
  }),
  agent: {
    actions: ["sortBy", "toggleRow", "selectRow", "deselectRow", "clearSelection"],
  },
});

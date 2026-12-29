import { booleanAttribute, Directive, inject, input, output } from "@angular/core";
import type { ChangeDetails } from "@ui-sdk/core";
import {
  dataGrid,
  type DataGridChangeReason,
  type DataGridSelectionMode,
  type DataGridSize,
  type DataGridSortDirection,
} from "@fluent-ui-sdk/primitives/data-grid";
import { usePart, usePrimitive } from "@ui-sdk/angular/primitive";

@Directive({
  standalone: true,
  selector: "[fluentDataGrid]",
  exportAs: "fluentDataGrid",
})
export class DataGrid {
  readonly size = input<DataGridSize>("medium");
  readonly selectionMode = input<DataGridSelectionMode>("none");
  readonly sortable = input(false, { transform: booleanAttribute });
  readonly sortColumn = input<string | undefined>(undefined);
  readonly defaultSortColumn = input<string | undefined>(undefined);
  readonly sortDirection = input<DataGridSortDirection | undefined>(undefined);
  readonly defaultSortDirection = input<DataGridSortDirection | undefined>(undefined);
  readonly selectedRows = input<readonly string[] | undefined>(undefined);
  readonly defaultSelectedRows = input<readonly string[] | undefined>(undefined);
  readonly subtleSelection = input(false, { transform: booleanAttribute });
  readonly resizableColumns = input(false, { transform: booleanAttribute });
  readonly label = input<string>("Data grid");

  readonly sortColumnChange = output<{
    column: string;
    details: ChangeDetails<DataGridChangeReason>;
  }>();
  readonly sortDirectionChange = output<{
    direction: DataGridSortDirection;
    details: ChangeDetails<DataGridChangeReason>;
  }>();
  readonly selectedRowsChange = output<{
    rows: readonly string[];
    details: ChangeDetails<DataGridChangeReason>;
  }>();

  readonly handle = usePrimitive(dataGrid, () => ({
    size: this.size(),
    selectionMode: this.selectionMode(),
    sortable: this.sortable(),
    sortColumn: this.sortColumn(),
    defaultSortColumn: this.defaultSortColumn(),
    sortDirection: this.sortDirection(),
    defaultSortDirection: this.defaultSortDirection(),
    selectedRows: this.selectedRows(),
    defaultSelectedRows: this.defaultSelectedRows(),
    subtleSelection: this.subtleSelection(),
    resizableColumns: this.resizableColumns(),
    label: this.label(),
    onSortColumnChange: (column, details) => this.sortColumnChange.emit({ column, details }),
    onSortDirectionChange: (direction, details) =>
      this.sortDirectionChange.emit({ direction, details }),
    onSelectedRowsChange: (rows, details) => this.selectedRowsChange.emit({ rows, details }),
  }));

  readonly state = usePart(this.handle, "root").state;
}

@Directive({
  standalone: true,
  selector: "[fluentDataGridHeader]",
  exportAs: "fluentDataGridHeader",
})
export class DataGridHeader {
  readonly state = usePart(inject(DataGrid).handle, "header").state;
}

@Directive({
  standalone: true,
  selector: "[fluentDataGridBody]",
  exportAs: "fluentDataGridBody",
})
export class DataGridBody {
  readonly state = usePart(inject(DataGrid).handle, "body").state;
}

@Directive({
  standalone: true,
  selector: "[fluentDataGridRow]",
  exportAs: "fluentDataGridRow",
})
export class DataGridRow {
  readonly value = input<string | undefined>(undefined);
  readonly header = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });

  readonly state = usePart(inject(DataGrid).handle, "row", () => ({
    value: this.value(),
    header: this.header(),
    disabled: this.disabled(),
  })).state;
}

@Directive({
  standalone: true,
  selector: "[fluentDataGridHeaderCell]",
  exportAs: "fluentDataGridHeaderCell",
})
export class DataGridHeaderCell {
  readonly value = input<string | undefined>(undefined);
  readonly sortable = input<boolean | undefined>(undefined);

  readonly state = usePart(inject(DataGrid).handle, "header-cell", () => ({
    value: this.value(),
    sortable: this.sortable(),
  })).state;
}

@Directive({
  standalone: true,
  selector: "[fluentDataGridCell]",
  exportAs: "fluentDataGridCell",
})
export class DataGridCell {
  readonly focusable = input(false, { transform: booleanAttribute });

  readonly state = usePart(inject(DataGrid).handle, "cell", () => ({
    focusable: this.focusable(),
  })).state;
}

@Directive({
  standalone: true,
  selector: "[fluentDataGridSelectionCell]",
  exportAs: "fluentDataGridSelectionCell",
})
export class DataGridSelectionCell {
  readonly value = input<string | undefined>(undefined);
  readonly disabled = input(false, { transform: booleanAttribute });

  readonly state = usePart(inject(DataGrid).handle, "selection-cell", () => ({
    value: this.value(),
    disabled: this.disabled(),
  })).state;
}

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

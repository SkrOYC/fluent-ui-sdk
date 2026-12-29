import { Directive, inject, input } from "@angular/core";
import {
  spinner,
  type SpinnerAppearance,
  type SpinnerLabelPosition,
  type SpinnerSize,
} from "@fluent-ui-sdk/primitives/spinner";
import { usePart, usePrimitive } from "@ui-sdk/angular/primitive";

@Directive({
  selector: "[fluentSpinner]",
  exportAs: "fluentSpinner",
})
export class Spinner {
  readonly appearance = input<SpinnerAppearance>("primary");
  readonly size = input<SpinnerSize>("medium");
  readonly labelPosition = input<SpinnerLabelPosition>("after");
  readonly labeled = input<boolean | undefined>(undefined);

  readonly handle = usePrimitive(spinner, () => ({
    appearance: this.appearance(),
    size: this.size(),
    labelPosition: this.labelPosition(),
    labeled: this.labeled(),
  }));

  readonly state = usePart(this.handle, "root").state;
}

@Directive({
  selector: "[fluentSpinnerTrack]",
  exportAs: "fluentSpinnerTrack",
})
export class SpinnerTrack {
  readonly state = usePart(inject(Spinner).handle, "track").state;
}

@Directive({
  selector: "[fluentSpinnerLabel]",
  exportAs: "fluentSpinnerLabel",
})
export class SpinnerLabel {
  readonly state = usePart(inject(Spinner).handle, "label").state;
}

export type {
  SpinnerAppearance,
  SpinnerLabelPosition,
  SpinnerOptions,
  SpinnerSize,
} from "@fluent-ui-sdk/primitives/spinner";

import { Directive, inject, input, output } from "@angular/core";
import {
  messageBar,
  type MessageBarIntent,
  type MessageBarLayout,
  type MessageBarPoliteness,
  type MessageBarShape,
} from "@fluent-ui-sdk/primitives/message-bar";
import { usePart, usePrimitive } from "@ui-sdk/angular/primitive";

@Directive({
  selector: "[fluentMessageBar]",
  exportAs: "fluentMessageBar",
})
export class MessageBar {
  readonly intent = input<MessageBarIntent>("info");
  readonly layout = input<MessageBarLayout>("singleline");
  readonly shape = input<MessageBarShape>("rounded");
  readonly politeness = input<MessageBarPoliteness | undefined>(undefined);
  readonly dismissed = input<boolean | undefined>(undefined);
  readonly defaultDismissed = input<boolean | undefined>(undefined);
  readonly dismissedChange = output<boolean>();

  readonly handle = usePrimitive(messageBar, () => ({
    intent: this.intent(),
    layout: this.layout(),
    shape: this.shape(),
    politeness: this.politeness(),
    dismissed: this.dismissed(),
    defaultDismissed: this.defaultDismissed(),
    onDismissedChange: (value) => this.dismissedChange.emit(value),
  }));

  readonly state = usePart(this.handle, "root").state;
}

@Directive({
  selector: "[fluentMessageBarBody]",
  exportAs: "fluentMessageBarBody",
})
export class MessageBarBody {
  readonly state = usePart(inject(MessageBar).handle, "body").state;
}

@Directive({
  selector: "[fluentMessageBarTitle]",
  exportAs: "fluentMessageBarTitle",
})
export class MessageBarTitle {
  readonly state = usePart(inject(MessageBar).handle, "title").state;
}

@Directive({
  selector: "[fluentMessageBarActions]",
  exportAs: "fluentMessageBarActions",
})
export class MessageBarActions {
  readonly state = usePart(inject(MessageBar).handle, "actions").state;
}

@Directive({
  selector: "[fluentMessageBarDismiss]",
  exportAs: "fluentMessageBarDismiss",
})
export class MessageBarDismiss {
  readonly state = usePart(inject(MessageBar).handle, "dismiss").state;
}

export type {
  MessageBarChangeReason,
  MessageBarIntent,
  MessageBarLayout,
  MessageBarOptions,
  MessageBarPoliteness,
  MessageBarShape,
} from "@fluent-ui-sdk/primitives/message-bar";

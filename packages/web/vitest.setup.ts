interface InternalsState {
  formValue: FormDataEntryValue | FormData | null;
  state: FormDataEntryValue | FormData | null;
  validity: ValidityStateFlags;
  validationMessage: string;
}

const internalsStore = new WeakMap<ElementInternals, InternalsState>();

function getInternalsState(instance: ElementInternals): InternalsState {
  let state = internalsStore.get(instance);
  if (!state) {
    state = {
      formValue: null,
      state: null,
      validity: {},
      validationMessage: "",
    };
    internalsStore.set(instance, state);
  }
  return state;
}

if (typeof ElementInternals !== "undefined") {
  const proto = ElementInternals.prototype;
  if (typeof proto.setFormValue !== "function") {
    Object.defineProperty(proto, "setFormValue", {
      value(
        this: ElementInternals,
        value: FormDataEntryValue | FormData | null,
        state?: FormDataEntryValue | FormData | null,
      ) {
        const entry = getInternalsState(this);
        entry.formValue = value;
        entry.state = state ?? value;
      },
      configurable: true,
      writable: true,
    });
  }
  if (typeof proto.setValidity !== "function") {
    Object.defineProperty(proto, "setValidity", {
      value(this: ElementInternals, flags: ValidityStateFlags = {}, message = "") {
        const entry = getInternalsState(this);
        entry.validity = { ...flags };
        entry.validationMessage = message;
      },
      configurable: true,
      writable: true,
    });
  }
}

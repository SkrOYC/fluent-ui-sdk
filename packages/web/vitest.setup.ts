if (typeof ElementInternals !== "undefined") {
  const proto = ElementInternals.prototype;
  if (typeof proto.setFormValue !== "function") {
    Object.defineProperty(proto, "setFormValue", {
      value: () => {},
      configurable: true,
      writable: true,
    });
  }
  if (typeof proto.setValidity !== "function") {
    Object.defineProperty(proto, "setValidity", {
      value: () => {},
      configurable: true,
      writable: true,
    });
  }
}

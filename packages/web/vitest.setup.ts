if (typeof ElementInternals !== "undefined") {
  const proto = ElementInternals.prototype as ElementInternals & {
    setFormValue?: (...args: unknown[]) => void
    setValidity?: (...args: unknown[]) => void
  }
  if (typeof proto.setFormValue !== "function") {
    proto.setFormValue = () => {}
  }
  if (typeof proto.setValidity !== "function") {
    proto.setValidity = () => {}
  }
}

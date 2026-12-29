<script lang="ts">
  import type { ComponentProps } from "svelte";
  import { Button as UiButton } from "@ui-sdk/svelte/button";
  import { isDomEventProp } from "../internal/index.js";

  export type LinkAppearance = "default" | "subtle";

  type UiButtonProps = ComponentProps<typeof UiButton>;

  interface Props extends UiButtonProps {
    appearance?: LinkAppearance;
    inline?: boolean;
    href?: string;
    target?: string;
    rel?: string;
  }

  let {
    appearance = "default",
    inline = false,
    href,
    target,
    rel,
    disabled,
    id,
    title,
    class: className,
    "aria-label": ariaLabel,
    children,
    onclick,
    ...rest
  }: Props = $props();

  function pickSafeAnchorAttrs(source: Record<string, unknown>): Record<string, unknown> {
    const result: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(source)) {
      if (
        key.startsWith("aria-") ||
        key.startsWith("data-") ||
        key === "lang" ||
        key === "dir" ||
        key === "download" ||
        key === "hreflang" ||
        key === "referrerpolicy" ||
        isDomEventProp(key)
      ) {
        result[key] = value;
      }
    }
    return result;
  }

  const safeAnchorAttrs = $derived(pickSafeAnchorAttrs(rest));
  const anchorClass = $derived(typeof className === "function" ? undefined : className);
  const rawRole = $derived(typeof rest["role"] === "string" ? rest["role"] : undefined);
  const resolvedRole = $derived(disabled ? (rawRole ?? "link") : rawRole);
</script>

{#if href !== undefined}
  <a
    {...safeAnchorAttrs}
    data-fluent="link"
    data-appearance={appearance}
    data-inline={inline ? "true" : undefined}
    href={disabled ? undefined : href}
    role={resolvedRole}
    {target}
    {rel}
    {id}
    {title}
    class={anchorClass}
    aria-label={ariaLabel}
    aria-disabled={disabled ? "true" : rest["aria-disabled"]}
    onclick={
      disabled || onclick
        ? (event) => {
            if (disabled) {
              event.preventDefault();
              return;
            }
            onclick?.(event, { source: event.detail === 0 ? "keyboard" : "mouse" });
          }
        : undefined
    }
  >
    {#if children}
      {@render children({ disabled: Boolean(disabled), pending: false, error: undefined })}
    {/if}
  </a>
{:else}
  <UiButton
    {...rest}
    data-fluent="link"
    data-appearance={appearance}
    data-inline={inline ? "true" : undefined}
    {disabled}
    {id}
    {title}
    class={className}
    aria-label={ariaLabel}
    {onclick}
    {children}
  />
{/if}

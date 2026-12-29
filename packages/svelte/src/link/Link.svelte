<script lang="ts">
  import type { ComponentProps } from "svelte";
  import { Button as UiButton } from "@ui-sdk/svelte/button";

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
    ...rest
  }: Props = $props();
</script>

{#if href !== undefined}
  <a
    data-fluent="link"
    data-appearance={appearance}
    data-inline={inline ? "true" : undefined}
    href={disabled ? undefined : href}
    {target}
    {rel}
    {id}
    {title}
    class={typeof className === "string" ? className : undefined}
    aria-label={ariaLabel}
    aria-disabled={disabled ? "true" : undefined}
  >
    {#if children}
      {@render children({ disabled: Boolean(disabled), pending: false, error: undefined })}
    {/if}
  </a>
{:else}
  <UiButton
    data-fluent="link"
    data-appearance={appearance}
    data-inline={inline ? "true" : undefined}
    {disabled}
    {id}
    {title}
    class={className}
    aria-label={ariaLabel}
    {...rest}
    {children}
  />
{/if}

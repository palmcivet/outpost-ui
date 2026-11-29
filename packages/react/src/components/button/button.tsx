import { Slot } from "@radix-ui/react-slot";
import {
  type ComponentProps,
  cloneElement,
  isValidElement,
  type ReactNode,
} from "react";

export type ButtonVariant =
  | "default"
  | "primary"
  | "secondary"
  | "ghost"
  | "link";

export type ButtonSize = "sm" | "md" | "lg" | "icon-sm" | "icon" | "icon-lg";

export type ButtonProps = ComponentProps<"button"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  halo?: boolean;
  block?: boolean;
  /** Render as the single child element instead of a `<button>`. */
  asChild?: boolean;
  /** Display the left terminal-node technical connector line (`•━━━━•`). */
  line?: boolean;
  /** Trailing circular icon badge concentrically inset into the right capsule cap. */
  icon?: ReactNode;
};

export function Button({
  variant = "default",
  size = "md",
  halo,
  block = false,
  line = false,
  icon,
  asChild = false,
  type,
  children,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  const resolvedHalo =
    halo ??
    (variant === "default" || variant === "primary" || variant === "secondary");

  const isCapsuleSize = size === "sm" || size === "md" || size === "lg";
  const hasTrailingIcon = icon !== undefined && icon !== null && isCapsuleSize;
  const hasDecorations = (line && isCapsuleSize) || hasTrailingIcon;

  const decorateContent = (label: ReactNode) => (
    <>
      {line && isCapsuleSize && (
        <span data-slot="button-line" aria-hidden="true" />
      )}
      {label !== undefined && label !== null && (
        <span data-slot="button-label">{label}</span>
      )}
      {hasTrailingIcon && (
        <span data-slot="button-icon" aria-hidden="true">
          {icon}
        </span>
      )}
    </>
  );

  const renderedChildren = !hasDecorations
    ? children
    : asChild && isValidElement<{ children?: ReactNode }>(children)
      ? cloneElement(
          children,
          undefined,
          decorateContent(children.props.children),
        )
      : decorateContent(children);

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      data-halo={resolvedHalo ? "true" : "false"}
      data-block={block ? "true" : undefined}
      {...(asChild ? {} : { type: type ?? "button" })}
      {...props}
    >
      {renderedChildren}
    </Comp>
  );
}

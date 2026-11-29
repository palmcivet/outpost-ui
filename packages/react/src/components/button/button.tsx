import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import {
  type ComponentProps,
  cloneElement,
  isValidElement,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";

export const buttonVariants = cva(
  [
    "relative inline-flex items-center justify-center whitespace-nowrap select-none cursor-pointer",
    "font-op-sans font-semibold tracking-wide leading-none",
    "rounded-op-pill border",
    "transition-colors duration-100",
    "outline-none focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-op-focus focus-visible:hover:outline-op-focus",
    "disabled:pointer-events-none disabled:opacity-45",
    "[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        default: [
          "bg-op-porcelain bg-op-topo-light text-op-porcelain-fg border-op-porcelain-border shadow-op-btn-light",
          "hover:bg-op-porcelain-hover active:bg-op-porcelain-active active:shadow-op-btn-press",
        ],
        primary: [
          "bg-op-accent bg-op-topo-light text-op-accent-fg border-op-accent-border shadow-op-btn-accent",
          "hover:bg-op-accent-hover active:bg-op-accent-active active:shadow-op-btn-press",
        ],
        secondary: [
          "bg-op-tactical bg-op-topo-dark text-op-tactical-fg border-op-tactical-border shadow-op-btn-dark",
          "hover:bg-op-tactical-hover active:bg-op-tactical-active active:shadow-op-btn-press",
        ],
        ghost:
          "border-transparent bg-transparent text-op-fg hover:bg-op-ghost-hover active:bg-op-ghost-active",
        link: [
          "border-transparent bg-transparent text-op-link",
          "underline decoration-1 underline-offset-4 decoration-op-link-underline",
          "hover:text-op-link-hover hover:decoration-current active:opacity-80",
        ],
      },
      size: {
        sm: "h-8 px-3.5 gap-1.5 text-xs",
        md: "h-10 px-5 gap-2 text-sm",
        lg: "h-12 px-6 gap-2.5 text-base",
        "icon-sm": "size-8 p-0 [&_svg]:size-3.5",
        icon: "size-10 p-0",
        "icon-lg": "size-12 p-0 [&_svg]:size-5",
      },
      halo: {
        true: "outline-solid outline-1 outline-offset-2",
        false: "",
      },
      block: {
        true: "w-full",
      },
    },
    compoundVariants: [
      {
        variant: "default",
        halo: true,
        className:
          "outline-op-halo-light hover:outline-op-halo-light-hover focus-visible:outline-op-focus",
      },
      {
        variant: "primary",
        halo: true,
        className:
          "outline-op-halo-accent hover:outline-op-halo-accent-hover focus-visible:outline-op-focus",
      },
      {
        variant: "secondary",
        halo: true,
        className:
          "outline-op-halo-dark hover:outline-op-halo-dark-hover focus-visible:outline-op-focus",
      },
      {
        variant: "ghost",
        halo: true,
        className:
          "outline-op-halo-dark hover:outline-op-halo-dark-hover focus-visible:outline-op-focus",
      },
      {
        variant: "link",
        halo: true,
        className:
          "outline-op-halo-accent hover:outline-op-halo-accent-hover focus-visible:outline-op-focus",
      },
    ],
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
);

export const buttonIconVariants = cva(
  "inline-flex shrink-0 items-center justify-center rounded-op-pill transition-colors duration-100",
  {
    variants: {
      variant: {
        default: "bg-op-porcelain-fg text-op-porcelain",
        primary: "bg-op-accent-fg text-op-accent",
        secondary: "bg-op-porcelain text-op-porcelain-fg",
        ghost: "bg-op-tactical text-op-tactical-fg",
        link: "bg-op-ghost-hover text-op-link",
      },
      size: {
        sm: "size-6 [&_svg]:size-3.5",
        md: "size-7 [&_svg]:size-4",
        lg: "size-9 [&_svg]:size-4",
        "icon-sm": "size-6 [&_svg]:size-3.5",
        icon: "size-7 [&_svg]:size-4",
        "icon-lg": "size-9 [&_svg]:size-4",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
);

export type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    /** Render as the single child element instead of a `<button>`. */
    asChild?: boolean;
    /** Display the left terminal-node technical connector line (`•━━━━•`). */
    line?: boolean;
    /** Trailing circular icon badge concentrically inset into the right capsule cap. */
    icon?: ReactNode;
  };

export function Button({
  className,
  variant,
  size,
  halo,
  block,
  line = false,
  icon,
  asChild = false,
  type,
  children,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  const resolvedVariant = variant ?? "default";
  const resolvedSize = size ?? "md";
  const resolvedHalo =
    halo ??
    (resolvedVariant === "default" ||
      resolvedVariant === "primary" ||
      resolvedVariant === "secondary");

  const isIconOnly =
    resolvedSize === "icon" ||
    resolvedSize === "icon-sm" ||
    resolvedSize === "icon-lg";
  const hasTrailingIcon = icon !== undefined && icon !== null && !isIconOnly;
  const hasDecorations = line || hasTrailingIcon;

  const concentricCapClass = hasTrailingIcon
    ? resolvedSize === "sm"
      ? "pr-op-cap-sm"
      : "pr-op-cap-md"
    : undefined;

  const decorateContent = (label: ReactNode) => (
    <>
      {line && !isIconOnly && (
        <span
          data-slot="button-line"
          aria-hidden="true"
          className={cn(
            "inline-flex flex-1 items-center opacity-50",
            resolvedSize === "sm"
              ? "min-w-5 mr-0.5"
              : resolvedSize === "lg"
                ? "min-w-10 mr-1"
                : "min-w-7 mr-0.5",
          )}
        >
          <span className="size-1 shrink-0 rounded-op-pill bg-current" />
          <span className="h-px flex-1 bg-current opacity-65" />
          <span className="size-1 shrink-0 rounded-op-pill bg-current" />
        </span>
      )}
      {label !== undefined && label !== null && (
        <span
          data-slot="button-label"
          className="inline-flex items-center gap-1.5"
        >
          {label}
        </span>
      )}
      {hasTrailingIcon && (
        <span
          data-slot="button-icon"
          aria-hidden="true"
          className={buttonIconVariants({
            variant: resolvedVariant,
            size: resolvedSize,
          })}
        >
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
      data-variant={resolvedVariant}
      data-size={resolvedSize}
      data-halo={resolvedHalo ? "true" : "false"}
      data-block={block ? "true" : undefined}
      className={cn(
        buttonVariants({
          variant: resolvedVariant,
          size: resolvedSize,
          halo: resolvedHalo,
          block,
        }),
        concentricCapClass,
        className,
      )}
      {...(asChild ? {} : { type: type ?? "button" })}
      {...props}
    >
      {renderedChildren}
    </Comp>
  );
}

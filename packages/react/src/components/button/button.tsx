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
    "font-ed-sans font-semibold tracking-wide leading-none",
    "rounded-ed-pill border",
    "transition-colors duration-100",
    "outline-none focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ed-focus focus-visible:hover:outline-ed-focus",
    "disabled:pointer-events-none disabled:opacity-45",
    "[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        default: [
          "bg-ed-porcelain bg-ed-topo-light text-ed-porcelain-fg border-ed-porcelain-border shadow-ed-btn-light",
          "hover:bg-ed-porcelain-hover active:bg-ed-porcelain-active active:shadow-ed-btn-press",
        ],
        primary: [
          "bg-ed-accent bg-ed-topo-light text-ed-accent-fg border-ed-accent-border shadow-ed-btn-accent",
          "hover:bg-ed-accent-hover active:bg-ed-accent-active active:shadow-ed-btn-press",
        ],
        secondary: [
          "bg-ed-tactical bg-ed-topo-dark text-ed-tactical-fg border-ed-tactical-border shadow-ed-btn-dark",
          "hover:bg-ed-tactical-hover active:bg-ed-tactical-active active:shadow-ed-btn-press",
        ],
        ghost:
          "border-transparent bg-transparent text-ed-fg hover:bg-ed-ghost-hover active:bg-ed-ghost-active",
        link: "border-transparent bg-transparent text-ed-link underline-offset-4 hover:underline",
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
          "outline-ed-halo-light hover:outline-ed-halo-light-hover focus-visible:outline-ed-focus",
      },
      {
        variant: "primary",
        halo: true,
        className:
          "outline-ed-halo-accent hover:outline-ed-halo-accent-hover focus-visible:outline-ed-focus",
      },
      {
        variant: "secondary",
        halo: true,
        className:
          "outline-ed-halo-dark hover:outline-ed-halo-dark-hover focus-visible:outline-ed-focus",
      },
      {
        variant: "ghost",
        halo: true,
        className:
          "outline-ed-halo-dark hover:outline-ed-halo-dark-hover focus-visible:outline-ed-focus",
      },
      {
        variant: "link",
        halo: true,
        className:
          "outline-ed-halo-accent hover:outline-ed-halo-accent-hover focus-visible:outline-ed-focus",
      },
    ],
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
);

export const buttonIconVariants = cva(
  "inline-flex shrink-0 items-center justify-center rounded-ed-pill transition-colors duration-100",
  {
    variants: {
      variant: {
        default: "bg-ed-porcelain-fg text-ed-porcelain",
        primary: "bg-ed-accent-fg text-ed-accent",
        secondary: "bg-ed-porcelain text-ed-porcelain-fg",
        ghost: "bg-ed-tactical text-ed-tactical-fg",
        link: "bg-ed-ghost-hover text-ed-link",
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
      ? "pr-ed-cap-sm"
      : "pr-ed-cap-md"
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
          <span className="size-1 shrink-0 rounded-ed-pill bg-current" />
          <span className="h-px flex-1 bg-current opacity-65" />
          <span className="size-1 shrink-0 rounded-ed-pill bg-current" />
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

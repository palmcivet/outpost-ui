import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export const indicatorVariants = cva(
  "pointer-events-none inline-block shrink-0 rotate-45 outline-solid outline-1 outline-offset-2",
  {
    variants: {
      variant: {
        default:
          "bg-op-notify text-op-notify shadow-op-notify outline-op-notify/75",
        accent:
          "bg-op-accent text-op-accent shadow-op-btn-accent outline-op-accent/75",
        muted: "bg-op-fg-muted text-op-fg-muted outline-op-fg-muted/55",
      },
      size: {
        sm: "size-2",
        md: "size-2.5",
        lg: "size-3",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
);

export const indicatorAnchorVariants = cva("absolute z-10", {
  variants: {
    placement: {
      "top-right": "",
      "top-left": "",
      "bottom-right": "",
      "bottom-left": "",
    },
    offset: {
      default: "",
      capsule: "",
      circular: "",
    },
  },
  compoundVariants: [
    { placement: "top-right", offset: "default", className: "-top-1 -right-1" },
    {
      placement: "top-right",
      offset: "capsule",
      className: "-top-1 right-2.5",
    },
    { placement: "top-right", offset: "circular", className: "top-0 right-0" },

    { placement: "top-left", offset: "default", className: "-top-1 -left-1" },
    { placement: "top-left", offset: "capsule", className: "-top-1 left-2.5" },
    { placement: "top-left", offset: "circular", className: "top-0 left-0" },

    {
      placement: "bottom-right",
      offset: "default",
      className: "-bottom-1 -right-1",
    },
    {
      placement: "bottom-right",
      offset: "capsule",
      className: "-bottom-1 right-2.5",
    },
    {
      placement: "bottom-right",
      offset: "circular",
      className: "bottom-0 right-0",
    },

    {
      placement: "bottom-left",
      offset: "default",
      className: "-bottom-1 -left-1",
    },
    {
      placement: "bottom-left",
      offset: "capsule",
      className: "-bottom-1 left-2.5",
    },
    {
      placement: "bottom-left",
      offset: "circular",
      className: "bottom-0 left-0",
    },
  ],
  defaultVariants: {
    placement: "top-right",
    offset: "default",
  },
});

export type IndicatorProps = ComponentProps<"span"> &
  VariantProps<typeof indicatorVariants> &
  VariantProps<typeof indicatorAnchorVariants> & {
    /** Toggle visibility of the indicator without unmounting wrapped children. */
    show?: boolean;
    /** Emit the expanding concentric 45° radar diamond wave. */
    pulse?: boolean;
    /** Accessible status announcement. Omit when decorative. */
    label?: string;
  };

export function Indicator({
  variant,
  size,
  placement,
  offset,
  show = true,
  pulse = true,
  label,
  className,
  children,
  ...props
}: IndicatorProps) {
  const resolvedVariant = variant ?? "default";
  const resolvedSize = size ?? "md";
  const resolvedPlacement = placement ?? "top-right";
  const resolvedOffset = offset ?? "default";

  const markerA11y = label
    ? ({ role: "status", "aria-label": label } as const)
    : ({ "aria-hidden": true } as const);

  const pingNode = pulse ? (
    <span
      data-slot="indicator-ping"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 border border-current animate-op-diamond-ping motion-reduce:hidden"
    />
  ) : null;

  if (children === undefined || children === null) {
    if (!show) return null;

    return (
      <span
        data-slot="indicator"
        data-variant={resolvedVariant}
        data-size={resolvedSize}
        data-pulse={pulse ? "true" : "false"}
        className={cn(
          "relative m-1",
          indicatorVariants({ variant: resolvedVariant, size: resolvedSize }),
          className,
        )}
        {...markerA11y}
        {...props}
      >
        {pingNode}
      </span>
    );
  }

  return (
    <span
      data-slot="indicator"
      data-variant={resolvedVariant}
      data-size={resolvedSize}
      data-placement={resolvedPlacement}
      data-offset={resolvedOffset}
      data-show={show ? "true" : "false"}
      className={cn("relative inline-flex shrink-0", className)}
      {...props}
    >
      {children}
      {show && (
        <span
          data-slot="indicator-marker"
          data-pulse={pulse ? "true" : "false"}
          className={cn(
            indicatorVariants({ variant: resolvedVariant, size: resolvedSize }),
            indicatorAnchorVariants({
              placement: resolvedPlacement,
              offset: resolvedOffset,
            }),
          )}
          {...markerA11y}
        >
          {pingNode}
        </span>
      )}
    </span>
  );
}

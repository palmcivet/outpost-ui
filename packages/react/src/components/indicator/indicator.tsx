import type { ComponentProps } from "react";

export type IndicatorVariant = "default" | "accent" | "muted";

export type IndicatorSize = "sm" | "md" | "lg";

export type IndicatorPlacement =
  | "top-right"
  | "top-left"
  | "bottom-right"
  | "bottom-left";

export type IndicatorOffset = "default" | "capsule" | "circular";

export type IndicatorProps = ComponentProps<"span"> & {
  variant?: IndicatorVariant;
  size?: IndicatorSize;
  placement?: IndicatorPlacement;
  offset?: IndicatorOffset;
  /** Toggle visibility of the indicator without unmounting wrapped children. */
  show?: boolean;
  /** Emit the expanding concentric 45° radar diamond wave. */
  pulse?: boolean;
  /** Accessible status announcement. Omit when decorative. */
  label?: string;
};

export function Indicator({
  variant = "default",
  size = "md",
  placement = "top-right",
  offset = "default",
  show = true,
  pulse = true,
  label,
  children,
  ...props
}: IndicatorProps) {
  const markerA11y = label
    ? ({ role: "status", "aria-label": label } as const)
    : ({ "aria-hidden": true } as const);

  const pingNode = pulse ? (
    <span data-slot="indicator-ping" aria-hidden="true" />
  ) : null;

  if (children === undefined || children === null) {
    if (!show) return null;

    return (
      <span
        data-slot="indicator"
        data-variant={variant}
        data-size={size}
        data-pulse={pulse ? "true" : "false"}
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
      data-variant={variant}
      data-size={size}
      data-placement={placement}
      data-offset={offset}
      data-show={show ? "true" : "false"}
      {...props}
    >
      {children}
      {show && (
        <span
          data-slot="indicator-marker"
          data-pulse={pulse ? "true" : "false"}
          {...markerA11y}
        >
          {pingNode}
        </span>
      )}
    </span>
  );
}

import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps, ComponentType, SVGProps } from "react";
import { cn } from "@/lib/cn";

export const iconVariants = cva(
  "inline-block shrink-0 select-none align-middle",
  {
    variants: {
      size: {
        xs: "size-3",
        sm: "size-3.5",
        md: "size-4",
        lg: "size-5",
        xl: "size-6",
      },
      tone: {
        current: "text-current",
        fg: "text-ed-fg",
        muted: "text-ed-fg-muted",
        accent: "text-ed-accent",
        notify: "text-ed-notify",
      },
    },
    defaultVariants: {
      size: "md",
      tone: "current",
    },
  },
);

export type IconGlyph = ComponentType<SVGProps<SVGSVGElement>>;

export type IconProps = ComponentProps<"svg"> &
  VariantProps<typeof iconVariants> & {
    /** Community or bespoke SVG icon component (e.g. from `lucide-react`). */
    icon?: IconGlyph;
    /** Accessible name. Omit for decorative icons to keep `aria-hidden="true"`. */
    label?: string;
    /** Merge icon classes and accessibility attributes onto a single SVG child. */
    asChild?: boolean;
  };

const SvgSlot = Slot as unknown as ComponentType<ComponentProps<"svg">>;

export function Icon({
  icon: IconComponent,
  size,
  tone,
  label,
  asChild = false,
  className,
  children,
  ...props
}: IconProps) {
  const resolvedSize = size ?? "md";
  const resolvedTone = tone ?? "current";
  const classes = cn(
    iconVariants({ size: resolvedSize, tone: resolvedTone }),
    className,
  );

  const a11yProps = label
    ? ({
        role: "img",
        "aria-label": label,
        "aria-hidden": undefined,
      } as const)
    : ({
        "aria-hidden": props["aria-hidden"] ?? true,
        focusable: "false",
      } as const);

  if (asChild) {
    return (
      <SvgSlot
        data-slot="icon"
        data-size={resolvedSize}
        data-tone={resolvedTone}
        className={classes}
        {...a11yProps}
        {...props}
      >
        {children}
      </SvgSlot>
    );
  }

  if (IconComponent) {
    return (
      <IconComponent
        data-slot="icon"
        data-size={resolvedSize}
        data-tone={resolvedTone}
        className={classes}
        {...a11yProps}
        {...props}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : (props["aria-hidden"] ?? true)}
      focusable={label ? undefined : "false"}
      data-slot="icon"
      data-size={resolvedSize}
      data-tone={resolvedTone}
      className={classes}
      {...props}
    >
      {children}
    </svg>
  );
}

/**
 * Endfield bespoke close glyph: four segmented diagonal blocks leaving a crisp
 * square gap at the center (sampled from `新提示.jpeg`).
 */
export function EndfieldCloseIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M5 5l4.6 4.6M19 5l-4.6 4.6M5 19l4.6-4.6M19 19l-4.6-4.6"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="butt"
      />
    </svg>
  );
}

/**
 * Endfield bespoke credit currency symbol (`F` mark sampled from `按钮+提示.jpeg`).
 */
export function EndfieldCreditIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M8.5 5.5h8.5M8.5 5.5v13M8.5 11.5h6.5M5.5 9h3"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="square"
      />
    </svg>
  );
}

/**
 * Endfield tactical concentric diamond glyph.
 */
export function EndfieldDiamondIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 3.5L20.5 12 12 20.5 3.5 12 12 3.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path d="M12 8.2L15.8 12 12 15.8 8.2 12 12 8.2Z" fill="currentColor" />
    </svg>
  );
}

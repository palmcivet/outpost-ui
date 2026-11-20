import { type ClassValue, clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const isOpToken = (value: string) => value.startsWith("op-");

/**
 * Custom `tailwind-merge` instance aware of Outpost UI `@theme` namespaces.
 *
 * Without registering `--background-image-op-*`, `--radius-op-*`, and
 * `--shadow-op-*`, standard `twMerge` misclassifies `bg-op-topo-*` as a
 * background color and strips `bg-op-porcelain` / `bg-op-tactical` / `bg-op-accent`.
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      radius: [isOpToken],
      shadow: [isOpToken],
      spacing: ["op-cap-sm", "op-cap-md"],
    },
    classGroups: {
      "bg-image": [
        {
          bg: [
            (value: string) =>
              value.startsWith("op-topo-") || value === "op-grid",
          ],
        },
      ],
    },
  },
});

/** Merge conditional class names, resolving conflicting Tailwind utilities. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

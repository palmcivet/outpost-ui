import { type ClassValue, clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const isEdToken = (value: string) => value.startsWith("ed-");

/**
 * Custom `tailwind-merge` instance aware of End UI `@theme` namespaces.
 *
 * Without registering `--background-image-ed-*`, `--radius-ed-*`, and
 * `--shadow-ed-*`, standard `twMerge` misclassifies `bg-ed-topo-*` as a
 * background color and strips `bg-ed-porcelain` / `bg-ed-tactical` / `bg-ed-accent`.
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      radius: [isEdToken],
      shadow: [isEdToken],
      spacing: ["ed-cap-sm", "ed-cap-md"],
    },
    classGroups: {
      "bg-image": [
        {
          bg: [
            (value: string) =>
              value.startsWith("ed-topo-") || value === "ed-grid",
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

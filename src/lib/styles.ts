/**
 * Lumina styling helpers.
 *
 * The visual design lives in `globals.css` as a set of bespoke
 * component classes (`.btn`, `.card`, `.section`, …) ported from the
 * static reference. Components compose those class names; `cn`
 * concatenates them while dropping falsy values. Tailwind utilities
 * remain available for one-off layout tweaks.
 */
type ClassValue = string | false | null | undefined;

export function cn(...values: ClassValue[]) {
  return values.filter(Boolean).join(" ");
}

/** Container width variants matching the reference `.container`. */
export type ContainerWidth = "default" | "wide" | "narrow";

export function container(width: ContainerWidth = "default") {
  return cn("container", width === "wide" && "wide", width === "narrow" && "narrow");
}

/** Button variants matching the reference `.btn`. */
export function button({
  variant = "primary",
  size = "md",
}: {
  variant?: "primary" | "ghost";
  size?: "sm" | "md";
} = {}) {
  return cn("btn", variant === "primary" && "btn-primary", variant === "ghost" && "btn-ghost", size === "sm" && "btn-sm");
}

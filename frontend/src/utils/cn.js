import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind classes intelligently.
 * Accepts any value accepted by clsx.
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

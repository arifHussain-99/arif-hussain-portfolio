import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Trim a long description to ~`max` characters, preferring a clean
 * sentence / clause boundary so cards stay to 1–2 readable lines.
 */
export function shorten(text: string, max = 170): string {
  if (text.length <= max) return text;
  const slice = text.slice(0, max);
  const stop = Math.max(
    slice.lastIndexOf(". "),
    slice.lastIndexOf(" — "),
    slice.lastIndexOf(": ")
  );
  if (stop > max * 0.5) return slice.slice(0, stop + 1).trimEnd();
  return slice.slice(0, slice.lastIndexOf(" ")).trimEnd() + "…";
}

/**
 * Simple utility to conditionally join class names
 * Filters out falsy values and joins with spaces
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}
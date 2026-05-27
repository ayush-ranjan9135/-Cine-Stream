import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format currency value (e.g. for budget or revenue)
 */
export function formatCurrency(amount: number | null | undefined): string {
  if (amount === undefined || amount === null || amount === 0) return "N/A";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Format runtime minutes into "Xd Yh Zm" or "Xh Ym"
 */
export function formatRuntime(minutes: number | null | undefined): string {
  if (!minutes) return "N/A";
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours === 0) return `${mins}m`;
  return `${hours}h ${mins}m`;
}

/**
 * Extract release year from full date string (YYYY-MM-DD)
 */
export function getReleaseYear(dateString: string | null | undefined): string {
  if (!dateString) return "N/A";
  return dateString.split("-")[0];
}

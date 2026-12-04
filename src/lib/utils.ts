import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

export function stripMarkdown(text: string): string {
  return text
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/\*(.*?)\*/g, "$1")
    .replace(/^\s*[-*+]\s+/gm, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function truncateSeoText(text: string, maxLength: number): string {
  const clean = stripMarkdown(text);
  if (clean.length <= maxLength) return clean;
  const trimmed = clean.slice(0, maxLength - 3);
  const lastSpace = trimmed.lastIndexOf(" ");
  return (lastSpace > maxLength * 0.6 ? trimmed.slice(0, lastSpace) : trimmed) + "...";
}


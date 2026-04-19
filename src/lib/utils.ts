import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("mn-MN", {
    style: "currency",
    currency: "MNT",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(date: Date | string): string {
  return new Intl.DateTimeFormat("mn-MN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(date));
}

export function generateOrderNo(): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `ISA-${timestamp}-${random}`;
}

export function generateCertNo(): string {
  const year = new Date().getFullYear();
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `ISA-${year}-${random}`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/--+/g, "-")
    .trim();
}

export function calculateDiscount(
  price: number,
  discountType: "PERCENT" | "FIXED",
  discountValue: number
): number {
  if (discountType === "PERCENT") {
    return Math.round((price * discountValue) / 100);
  }
  return Math.min(discountValue, price);
}

export function courseLevelLabel(level: string): string {
  const map: Record<string, string> = {
    IMPLEMENTATION: "Хэрэгжүүлэлт",
    INTERNAL_AUDITOR: "Дотоод аудитор",
    LEAD_AUDITOR: "Тэргүүлэх аудитор",
    MANAGER: "Менежер",
  };
  return map[level] || level;
}

export function isoTagColor(standard: string): { bg: string; text: string } {
  if (standard.includes("9001"))
    return { bg: "rgba(26,82,118,.08)", text: "#1a5276" };
  if (standard.includes("14001"))
    return { bg: "rgba(39,174,96,.08)", text: "#27ae60" };
  if (standard.includes("45001"))
    return { bg: "rgba(192,57,43,.08)", text: "#c0392b" };
  if (standard.includes("27001"))
    return { bg: "rgba(142,68,173,.08)", text: "#8e44ad" };
  if (standard.includes("22000"))
    return { bg: "rgba(243,156,18,.08)", text: "#f39c12" };
  return { bg: "rgba(184,134,11,.08)", text: "#b8860b" };
}

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// Fungsi `cn` gaya shadcn/ui: menggabungkan nama class Tailwind.
// twMerge membuat class dari pemanggil menimpa bawaan komponen (mis. text-ink menimpa text-black),
// jadi komponen Aceternity bisa dipakai apa adanya lalu disesuaikan lewat className.
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

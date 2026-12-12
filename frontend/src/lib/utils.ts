// Pengganti kecil fungsi `cn` dari shadcn/ui: menggabungkan nama class Tailwind.
// (Proyek ini tidak memakai shadcn, jadi tidak perlu clsx/tailwind-merge.)
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

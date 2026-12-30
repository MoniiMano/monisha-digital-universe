export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export const MOTION_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const NAV_ITEMS = [
  { label: "Story", href: "#about", index: "01" },
  { label: "Works", href: "#projects", index: "02" },
  { label: "Lab", href: "#playground", index: "03" },
  { label: "Stack", href: "#skills", index: "04" },
  { label: "Path", href: "#experience", index: "05" },
  { label: "Contact", href: "#contact", index: "06" },
] as const;

import type { Stat } from "@/types";

export const ABOUT_STATS: Stat[] = [
  { value: "[00]", label: "عدد الطلاب" },
  { value: "[00]", label: "عدد المشاريع" },
  { value: "[00]", label: "عدد الخدمات" },
];

export const TEAM = [
  { image: "/assets/about/team-1.webp", name: "[اسم عضو الفريق]", role: "[المسمى الوظيفي]" },
  { image: "/assets/about/team-2.webp", name: "[اسم عضو الفريق]", role: "[المسمى الوظيفي]" },
  { image: "/assets/about/team-3.webp", name: "[اسم عضو الفريق]", role: "[المسمى الوظيفي]" },
  { image: "/assets/about/team-4.webp", name: "[اسم عضو الفريق]", role: "[المسمى الوظيفي]" },
] as const;

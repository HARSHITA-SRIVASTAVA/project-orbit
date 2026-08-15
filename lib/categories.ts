import type { ProjectCategory } from "@/types/project";
import type { Milestone } from "@/types/milestone";

type Style = {
  /** inline color so it adapts to theme via CSS vars */
  color: string;
  /** translucent tint for chip backgrounds */
  tint: string;
};

export const projectCategoryStyle: Record<ProjectCategory, Style> = {
  "Full Stack": {
    color: "var(--accent)",
    tint: "color-mix(in srgb, var(--accent) 12%, transparent)",
  },
  Backend: {
    color: "var(--accent-2)",
    tint: "color-mix(in srgb, var(--accent-2) 14%, transparent)",
  },
  "Machine Learning": {
    color: "var(--accent-3)",
    tint: "color-mix(in srgb, var(--accent-3) 14%, transparent)",
  },
};

type MilestoneCategory = Milestone["category"];

export const milestoneCategoryStyle: Record<MilestoneCategory, Style> = {
  Coding: {
    color: "var(--accent)",
    tint: "color-mix(in srgb, var(--accent) 12%, transparent)",
  },
  Cloud: {
    color: "var(--accent-3)",
    tint: "color-mix(in srgb, var(--accent-3) 14%, transparent)",
  },
  Certification: {
    color: "var(--accent-2)",
    tint: "color-mix(in srgb, var(--accent-2) 14%, transparent)",
  },
  Community: {
    color: "var(--success)",
    tint: "color-mix(in srgb, var(--success) 14%, transparent)",
  },
  Leadership: {
    color: "#e0761f",
    tint: "color-mix(in srgb, #e0761f 14%, transparent)",
  },
};

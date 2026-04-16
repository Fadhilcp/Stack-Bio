import { Category } from "./skillCategories";

export const CATEGORY_COLORS: Record<Category, { dot: string; badge: string; text: string }> = {
  Languages:  { dot: "bg-indigo-400",  badge: "bg-indigo-500/10 border-indigo-500/20",  text: "text-indigo-400"  },
  Frameworks: { dot: "bg-cyan-400",    badge: "bg-cyan-500/10 border-cyan-500/20",      text: "text-cyan-400"    },
  Tools:      { dot: "bg-violet-400",  badge: "bg-violet-500/10 border-violet-500/20",  text: "text-violet-400"  },
  Databases:  { dot: "bg-emerald-400", badge: "bg-emerald-500/10 border-emerald-500/20",text: "text-emerald-400" },
  Other:      { dot: "bg-slate-400",   badge: "bg-slate-500/10 border-slate-500/20",    text: "text-slate-400"   },
};
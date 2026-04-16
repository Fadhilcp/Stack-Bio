import { Category } from "@/constants/skillCategories";
import { SkillCategory } from "@prisma/client";

export const mapCategory = (cat: SkillCategory): Category => {
  switch (cat) {
    case "LANGUAGE":
      return "Languages";
    case "FRAMEWORK":
      return "Frameworks";
    case "TOOL":
      return "Tools";
    case "DATABASE":
      return "Databases";
    case "OTHER":
      return "Other";
  }
};
import { Category } from "@/constants/skillCategories";
import { SkillCategory } from "@prisma/client";

export const mapToDbCategory = (cat: Category): SkillCategory => {
  switch (cat) {
    case "Languages":
      return "LANGUAGE";
    case "Frameworks":
      return "FRAMEWORK";
    case "Tools":
      return "TOOL";
    case "Databases":
      return "DATABASE";
    case "Other":
      return "OTHER";
  }
};
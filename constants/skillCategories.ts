export const CATEGORIES = ["Languages", "Frameworks", "Tools", "Databases", "Other"] as const;

export type Category = typeof CATEGORIES[number];
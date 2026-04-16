import { SkillCategory } from "@prisma/client";


class SkillService {
    async createSkill(skill: { name: string; category: SkillCategory; order: number; }){
        await fetch("/api/skills", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(skill)
        })
    }

    async deleteSkill(skillId: string){
        await fetch(`/api/skills/${skillId}`, {
            method: "DELETE",
        });
    }
}

export const skillService = new SkillService();
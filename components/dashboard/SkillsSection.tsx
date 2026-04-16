"use client";

import { Cpu, Plus, X } from "lucide-react";
import { useState, KeyboardEvent, useEffect } from "react";
import Section from "../ui/Section";
import { CATEGORIES, Category } from "@/constants/skillCategories";
import { CATEGORY_COLORS } from "@/constants/skillCategoryColors";
import { UserFull } from "@/types/user";
import { mapCategory } from "@/mappers/mapCategory";
import { Skill as DbSkill } from "@prisma/client";
import { skillService } from "@/services/skill.service";
import { ISkill } from "@/types/skill";
import { mapToDbCategory } from "@/mappers/mapToDbCategory";

interface Props {
  user: UserFull
}

export default function SkillsSection({ user }: Props) {
  const [skills, setSkills] = useState<ISkill[]>([]);
  const [input, setInput] = useState("");
  const [order, setOrder] = useState(0);
  const [activeCategory, setActive] = useState<Category>("Languages");

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const response = await fetch("/api/skills");
        const dbSkills: DbSkill[] = await response.json();

        const formattedSkills = dbSkills.map((skill) => ({
          id: skill.id,
          name: skill.name,
          category: mapCategory(skill.category),
          order: skill.order
        }));

        setSkills(formattedSkills)
      } catch (error) {
        console.error("Failed to fetch skills", skills);
      }
    }

    fetchSkills();
  }, []);

  async function addSkill() {
    const name = input.trim();

    if (!name) return;

    const exists = skills.some(
      (s) => s.name.toLowerCase() === name.toLowerCase() && s.category === activeCategory
    );

    if (exists) { setInput(""); return; }

    const newSkill: ISkill = {
      id: Date.now().toString(),
      name,
      category: activeCategory,
      order
    };

    setSkills((prev) => [...prev, newSkill]);

    await skillService.createSkill({
      name,
      category: mapToDbCategory(activeCategory),
      order
    })
    
    setInput("");
    setOrder(0);
  }

  async function removeSkill(id: string) {
    setSkills((prev) => prev.filter((s) => s.id !== id));

    await skillService.deleteSkill(id);
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") { e.preventDefault(); addSkill(); }
  }

  const grouped = CATEGORIES.reduce((acc, cat) => {
    acc[cat] = skills.filter((s) => s.category === cat);
    return acc;
  }, {} as Record<Category, ISkill[]>);

  return (
    <Section
      icon={<Cpu size={14} className="text-indigo-400" />}
      title="Skills"
      sub={`${skills.length} skills`}
    >
      {/* Category tabs */}
      <div className="flex gap-1.5 flex-wrap">
        {CATEGORIES.map((cat) => {
          const c = CATEGORY_COLORS[cat];
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium border transition-all ${
                isActive
                  ? `${c.badge} ${c.text} border-opacity-100`
                  : "bg-transparent border-slate-700/40 text-slate-500 hover:text-slate-300"
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${isActive ? c.dot : "bg-slate-600"}`} />
              {cat}
              {grouped[cat].length > 0 && (
                <span className={`ml-0.5 text-[10px] ${isActive ? c.text : "text-slate-600"}`}>
                  {grouped[cat].length}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Skill chips per category */}
      <div className="flex flex-col gap-4">
        {CATEGORIES.map((cat) => {
          const catSkills = grouped[cat];
          if (catSkills.length === 0) return null;
          const c = CATEGORY_COLORS[cat];
          return (
            <div key={cat}>
              <div className="flex items-center gap-2 mb-2">
                <span className={`w-1.5 h-1.5 rounded-full ${c.dot}`} />
                <span className="text-[11px] text-slate-500 uppercase tracking-widest font-mono">{cat}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {catSkills.map((skill) => (
                  <span
                    key={skill.id}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[12px] font-medium border ${c.badge} ${c.text}`}
                  >
                    {skill.name}
                    <button
                      onClick={() => removeSkill(skill.id)}
                      className="opacity-50 hover:opacity-100 transition-opacity"
                    >
                      <X size={10} />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add input */}
      <div className="flex gap-2 items-center mt-1">
        <div className="flex-1 flex items-center gap-2 bg-[#0A0F1E]/80 border border-indigo-500/15 rounded-lg px-3 py-2 focus-within:border-indigo-500/40 transition-colors">
          <span className={`w-2 h-2 rounded-full shrink-0 ${CATEGORY_COLORS[activeCategory].dot}`} />
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder={`Add to ${activeCategory}... (press Enter)`}
            className="flex-1 bg-transparent text-sm text-slate-300 placeholder-slate-600 focus:outline-none"
          />
        </div>
        <input
          type="number"
          value={order}
          onChange={(e) => setOrder(Number(e.target.value))}
          placeholder="Order"
          className="w-20 bg-[#0A0F1E]/80 border border-indigo-500/15 rounded-lg px-2 py-2 text-sm text-slate-300 focus:outline-none"
        />
        <button
          onClick={addSkill}
          className="w-9 h-9 flex items-center justify-center rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 hover:bg-indigo-500/20 transition-colors shrink-0"
        >
          <Plus size={15} />
        </button>
      </div>
    </Section>
  );
}
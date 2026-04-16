"use client";

import { Palette } from "lucide-react";
import { useState } from "react";
import Section from "../ui/Section";
import SaveButton from "../button/SaveButton";

const BG_COLORS = ["#0A0F1E","#1E3A5F","#1A1A2E","#0F2027","#1F1B2E","#0D1F12"];

export default function AppearanceSection() {
  const [darkMode, setDarkMode] = useState(true);
  const [showIcons, setShowIcons] = useState(true);
  const [compact, setCompact] = useState(false);
  const [bgColor, setBgColor] = useState(BG_COLORS[0]);

  return (
    <Section icon={<Palette size={14} className="text-indigo-400" />} title="Appearance">
      <Toggle label="Dark mode on public page" value={darkMode} onChange={setDarkMode} />
      <Toggle label="Show link icons" value={showIcons} onChange={setShowIcons} />
      <Toggle label="Compact layout" value={compact} onChange={setCompact} />

      <div className="mt-3">
        <p className="text-[11px] text-slate-500 mb-2">Background color</p>
        <div className="flex gap-2">
          {BG_COLORS.map((c) => (
            <button
              key={c}
              onClick={() => setBgColor(c)}
              style={{ background: c }}
              className={`w-6 h-6 rounded-full border-2 transition-all ${
                bgColor === c ? "border-white scale-110" : "border-transparent"
              }`}
            />
          ))}
        </div>
      </div>

      <SaveButton onClick={() => {}} />
    </Section>
  );
}

function Toggle({ label, value, onChange }: { label: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-indigo-500/7 last:border-0">
      <span className="text-[13px] text-slate-400">{label}</span>
      <button
        onClick={() => onChange(!value)}
        className={`relative w-9 h-5 rounded-full transition-colors ${value ? "bg-indigo-500" : "bg-slate-700"}`}
      >
        <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all ${value ? "left-4" : "left-0.5"}`} />
      </button>
    </div>
  );
}
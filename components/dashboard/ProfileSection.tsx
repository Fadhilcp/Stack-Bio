"use client";

import { User, Camera, Globe, MapPin, Briefcase, Link2 } from "lucide-react";
import { useState, useRef } from "react";
import SaveButton from "../button/SaveButton";
import Section from "../ui/Section";
import { UserFull } from "@/types/user";
import { profileService } from "@/services/profile.service";

interface Props {
  user: UserFull;
}

export default function ProfileSection({ user }: Props) {
  const [name, setName]           = useState(user?.name ?? "");
  const [bio, setBio]             = useState(user?.bio ?? "");
  const [imageUrl, setImageUrl]   = useState(user?.image ?? "");
  const [preview, setPreview]     = useState(user?.image ?? "");
  const [username, setUsername]   = useState(user?.username ?? "");
  const [location, setLocation]   = useState(user?.location ?? "");
  const [company, setCompany]     = useState(user?.company ?? "");
  const [website, setWebsite]     = useState(user?.website ?? "");
  const [role, setRole] = useState(user?.title ?? "");

  const fileRef = useRef<HTMLInputElement>(null);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    // preview
    const previewUrl = URL.createObjectURL(file);
    setPreview(previewUrl);

    // upload
    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
    });

    const data = await res.json();

    if (data.secure_url) {
        setImageUrl(data.secure_url);
    }
  }

  function handleUrlBlur() {
    if (imageUrl.startsWith("http")) setPreview(imageUrl);
  }

  const initials = name
    ? name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : user?.email?.[0].toUpperCase() ?? "?";

  async function handleSave() {
        await profileService.updateProfile({
          name, bio, imageUrl, username, website, location, company, role
        })
  }

  return (
    <Section icon={<User size={14} className="text-indigo-400" />} title="Profile" sub="Updates User model">

      {/* Avatar uploader */}
      <div className="flex items-center gap-5 mb-2">
        <div className="relative shrink-0">
          <div className="w-20 h-20 rounded-full border-2 border-indigo-500/30 overflow-hidden bg-indigo-500/10 flex items-center justify-center">
            {preview ? (
              <img src={preview} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <span className="text-xl font-bold text-indigo-400">{initials}</span>
            )}
          </div>
          <button
            onClick={() => fileRef.current?.click()}
            className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-indigo-500 border-2 border-[#111827] flex items-center justify-center hover:bg-indigo-400 transition-colors"
          >
            <Camera size={11} className="text-white" />
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
          />
        </div>

        <div className="flex flex-col gap-1 flex-1">
          <p className="text-[13px] text-slate-300 font-medium">Profile photo</p>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Upload an image or paste a URL below. Recommended: square, at least 200×200px.
          </p>
          <button
            onClick={() => fileRef.current?.click()}
            className="self-start mt-1 px-3 py-1 text-[11px] text-indigo-400 border border-indigo-500/25 rounded-md hover:bg-indigo-500/8 transition-colors"
          >
            Upload photo
          </button>
        </div>
      </div>

      <Divider label="Basic info" />

      <div className="grid grid-cols-2 gap-3">
        <Field label="Display name" icon={<User size={11} />}>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="John Smith"
            className={inputCls}
          />
        </Field>
        <Field label="Username" icon={<span className="text-slate-500 text-[11px] font-mono">@</span>}>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="johnsmith"
            className={inputCls}
          />
        </Field>
      </div>

      <Field label="Bio">
        <textarea
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          rows={3}
          maxLength={200}
          placeholder="Full-stack developer passionate about open source..."
          className={inputCls + " resize-none"}
        />
        <span className="text-[10px] text-slate-600 self-end">{bio.length}/200</span>
      </Field>

      <div className="grid grid-cols-2 gap-3">
        <Field label="Role / title" icon={<Briefcase size={11} />}>
          <input
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="Senior Frontend Engineer"
            className={inputCls}
          />
        </Field>
        <Field label="Company / org" icon={<Briefcase size={11} />}>
          <input
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Acme Inc. / @acme"
            className={inputCls}
          />
        </Field>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Field label="Location" icon={<MapPin size={11} />}>
          <input
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="San Francisco, CA"
            className={inputCls}
          />
        </Field>
        <Field label="Website" icon={<Globe size={11} />}>
          <input
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            placeholder="https://yoursite.dev"
            className={inputCls}
          />
        </Field>
      </div>

      <SaveButton onClick={handleSave} />
    </Section>
  );
}

const inputCls =
  "w-full bg-[#0A0F1E]/80 border border-indigo-500/15 rounded-lg px-3 py-2 text-sm text-slate-300 placeholder-slate-600 focus:outline-none focus:border-indigo-500/40 transition-colors";

function Field({
  label,
  icon,
  children,
}: {
  label: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="flex items-center gap-1 text-[11px] text-slate-500">
        {icon && <span className="text-slate-600">{icon}</span>}
        {label}
      </label>
      {children}
    </div>
  );
}

function Divider({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3 my-1">
      <div className="flex-1 h-px bg-indigo-500/10" />
      <span className="text-[10px] text-slate-600 uppercase tracking-widest font-mono">{label}</span>
      <div className="flex-1 h-px bg-indigo-500/10" />
    </div>
  );
}
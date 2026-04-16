"use client";

import { Link2, Pencil, Trash2, Plus } from "lucide-react";
import { useState } from "react";
import Section from "../ui/Section";
import { ILink } from "@/types/link";
import { linkService } from "@/services/link.service";

export default function LinksSection() {
  const [links, setLinks] = useState<ILink[]>([]);
  const [adding, setAdding] = useState(false);
  const [title, setTitle] = useState("");
  const [icon, setIcon] = useState("");
  const [order, setOrder] = useState(0);
  const [url, setUrl] = useState("");

  //for edit
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editUrl, setEditUrl] = useState("");
  const [editOrder, setEditOrder] = useState(0);
  const [editIcon, setEditIcon] = useState("");

  async function addLink() {
    if (!title || !url) return;

    const createdLink = await linkService.addLink({
      title,
      url,
      icon,
      order 
    })
    console.log("🚀 ~ addLink ~ createdLink:", createdLink)

    setLinks((prev) => [...prev, createdLink]);

    setTitle("");
    setUrl("");
    setAdding(false);
  }

  async function deleteLink(id: string) {
    setLinks((prev) => prev.filter((l) => l.id !== id));

    await fetch(`/api/links/${id}`, {
      method: "DELETE",
    });
  }

  function startEdit(link: ILink) {
    setEditingId(link.id);
    setEditTitle(link.title);
    setEditUrl(link.url);
  }

  async function saveEdit(linkId: string) {
    const updated = await linkService.updateLink(linkId, {
      title: editTitle,
      url: editUrl,
      icon: editIcon,
      order: editOrder,
    });

    setLinks((prev) =>
      prev.map((l) => (l.id === linkId ? updated : l))
    );

    setEditingId(null);
  }

  return (
    <Section icon={<Link2 size={14} className="text-indigo-400" />} title="Links" sub={`${links.length} links`}>
      <div className="flex flex-col gap-2">
        {links.map((link) => (
          <div key={link.id} className="flex items-center gap-3 bg-[#0A0F1E]/60 border border-indigo-500/10 rounded-lg px-3 py-2.5">
            <span className="w-2 h-2 rounded-full bg-indigo-400 shrink-0" />
            <div className="flex-1 min-w-0">
              {/* <p className="text-[13px] text-slate-300 font-medium">{link.title}</p>
              <p className="text-[11px] text-slate-600 truncate">{link.url}</p> */}

              {editingId === link.id ? (
                <>
                  <input value={editTitle} onChange={(e) => setEditTitle(e.target.value)} className={inputCls} />
                  <input value={editUrl} onChange={(e) => setEditUrl(e.target.value)} className={inputCls} />
                  <button onClick={() => saveEdit(link.id)}>Save</button>
                </>
              ) : (
                <>
                  <p>{link.title}</p>
                  <p>{link.url}</p>
                </>
              )}
            </div>
            <div className="flex gap-1.5">
              <IconBtn icon={<Pencil size={11} />} color="indigo" onClick={() => startEdit(link)} />
              <IconBtn icon={<Trash2 size={11} />} color="red" onClick={() => deleteLink(link.id)} />
            </div>
          </div>
        ))}

        {adding && (
          <div className="flex gap-2 items-center">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Label (e.g. GitHub)"
              className={inputCls + " flex-1"}
            />
            <input
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="URL"
              className={inputCls + " flex-1"}
            />
            <button onClick={addLink} className="px-3 py-2 bg-indigo-500 text-white text-xs rounded-lg font-medium hover:bg-indigo-400 transition-colors">
              Add
            </button>
            <button onClick={() => setAdding(false)} className="px-3 py-2 text-slate-500 text-xs hover:text-slate-300 transition-colors">
              Cancel
            </button>
          </div>
        )}

        {!adding && (
          <button
            onClick={() => setAdding(true)}
            className="flex items-center justify-center gap-1.5 w-full py-2 border border-dashed border-indigo-500/25 rounded-lg text-xs text-indigo-400 hover:bg-indigo-500/5 transition-colors"
          >
            <Plus size={12} /> Add link
          </button>
        )}
      </div>
    </Section>
  );
}

const inputCls = "bg-[#0A0F1E]/80 border border-indigo-500/15 rounded-lg px-3 py-2 text-sm text-slate-300 placeholder-slate-600 focus:outline-none focus:border-indigo-500/40";

function IconBtn({ icon, color, onClick }: { icon: React.ReactNode; color: "indigo" | "red"; onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`w-7 h-7 rounded-md border flex items-center justify-center transition-colors ${
        color === "red"
          ? "border-red-500/20 text-red-400/60 hover:text-red-400 hover:bg-red-500/10"
          : "border-indigo-500/20 text-indigo-400/60 hover:text-indigo-400 hover:bg-indigo-500/10"
      }`}
    >
      {icon}
    </button>
  );
}
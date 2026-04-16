import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

import ProfileSection from "@/components/dashboard/ProfileSection";
import LinksSection from "@/components/dashboard/LinksSection";
import AppearanceSection from "@/components/dashboard/AppearanceSection";

import Sidebar from "@/components/ui/Sidebar";
import SkillsSection from "@/components/dashboard/SkillsSection";
import { db } from "@/lib/db";

export default async function Page() {
  const session = await auth();

  if (!session || !session.user?.id) redirect("/register");

  const initials = session.user?.name
    ?.split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase() ?? "?";

  const user = await db.user.findUnique({ 
    where: { id: session.user.id } ,
    include: {
      links: true, skills: true, appearance: true
    },
  });

  if (!user) {
    return <div>No user</div>;
  }

  return (
    <div className="flex min-h-screen  font-['Sora',sans-serif]">

      {/* Sidebar */}
      <Sidebar/>

      {/* Main */}
      <div className="flex-1 flex flex-col">
        {/* Topbar */}
        <header className="flex items-center justify-between px-6 py-3.5 border-b border-indigo-500/10 bg-[#0A0F1E]">
          <h1 className="text-[15px] font-semibold text-slate-100 tracking-tight">Dashboard</h1>
          <div className="flex items-center gap-2.5">
            <span className="text-xs text-slate-500">{session.user?.email}</span>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center text-xs font-semibold text-white">
              {initials}
            </div>
          </div>
        </header>

        {/* Sections */}
        <main className="flex-1 p-6 flex flex-col gap-4 overflow-y-auto">
          <ProfileSection user={user} />
          <SkillsSection user={user}/>
          <LinksSection />
          <AppearanceSection />
        </main>
      </div>
    </div>
  );
}
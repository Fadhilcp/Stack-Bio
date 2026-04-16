import SignOutButton from "../button/SignOutButton";
import NavItem from "./NavItem";

import { LayoutDashboard, User, Link2, Palette } from "lucide-react";

const Sidebar = () => {
    return (
        <aside className="w-52 bg-[#0D1424] border-r border-indigo-500/10 flex flex-col py-5 shrink-0">
            {/* Logo */}
             <div className="flex items-center gap-2 px-4 pb-5 mb-3 border-b border-indigo-500/10">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center">
                <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
                    <path d="M8 2L10.5 6.5H13.5L11 9.5L12 14L8 11.5L4 14L5 9.5L2.5 6.5H5.5L8 2Z" fill="white" fillOpacity="0.9"/>
                </svg>
                </div>
                <span className="text-[13px] font-bold text-slate-100 tracking-tight">
                Stack<span className="text-indigo-400">Bio</span>
                </span>
            </div>

            <p className="text-[10px] text-slate-600 uppercase tracking-widest px-4 mb-1 font-mono">menu</p>
            <NavItem href="/dashboard" icon={<LayoutDashboard size={14}/>} label="Dashboard" active />
            <NavItem href="/dashboard/profile" icon={<User size={14}/>} label="Profile" />
            <NavItem href="/dashboard/links" icon={<Link2 size={14}/>} label="Links" />
            <NavItem href="/dashboard/appearance" icon={<Palette size={14}/>} label="Appearance" />

            <div className="mt-auto px-4">
                <SignOutButton />
            </div>
        </aside> 
    );
}

export default Sidebar;
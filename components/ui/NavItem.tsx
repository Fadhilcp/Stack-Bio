function NavItem({
  href, icon, label, active,
}: {
  href: string; icon: React.ReactNode; label: string; active?: boolean;
}) {
  return (
    <a
      href={href}
      className={`flex items-center gap-2 px-4 py-2 text-[13px] border-l-2 transition-all ${
        active
          ? "text-indigo-400 bg-indigo-500/8 border-indigo-500"
          : "text-slate-500 border-transparent hover:text-slate-300"
      }`}
    >
      {icon}
      {label}
    </a>
  );
}

export default NavItem;
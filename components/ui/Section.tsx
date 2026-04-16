
function Section({ icon, title, sub, children }: {
  icon: React.ReactNode; title: string; sub?: string; children: React.ReactNode;
}) {
  return (
    <div className="bg-gray-900/80 border border-indigo-500/12 rounded-2xl p-5">
      <div className="flex items-center gap-2.5 mb-4">
        <div className="w-7 h-7 rounded-lg bg-indigo-500/10 flex items-center justify-center">{icon}</div>
        <span className="text-[13px] font-semibold text-slate-200 tracking-tight">{title}</span>
        {sub && <span className="ml-auto text-[11px] text-slate-600">{sub}</span>}
      </div>
      <div className="flex flex-col gap-3">{children}</div>
    </div>
  ); 
}

export default Section;
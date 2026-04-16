import AuthButtons from "@/components/button/AuthButton";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

const RegisterPage = async () => {

  const session = await auth();

  if (session) {
    redirect("/dashboard");
  }
  
  return (
    <div className="relative flex flex-col flex-1 items-center justify-center min-h-screen font-['Sora',sans-serif] overflow-hidden">

      {/* Card */}
      <div className="relative z-10 w-full max-w-[420px] mx-4 bg-gray-900/85 backdrop-blur-xl rounded-2xl p-10 border border-indigo-500/20 shadow-[0_0_0_1px_rgba(99,102,241,0.08)]">

        {/* Logo */}
        <div className="flex items-center gap-2 mb-6">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path d="M8 2L10.5 6.5H13.5L11 9.5L12 14L8 11.5L4 14L5 9.5L2.5 6.5H5.5L8 2Z" fill="white" fillOpacity="0.9"/>
            </svg>
          </div>
          <span className="text-[15px] font-bold text-slate-100 tracking-tight">
            Stack<span className="text-indigo-400">Bio</span>
          </span>
        </div>

        {/* Badge */}
        <div className="inline-flex items-center gap-1.5 bg-indigo-500/10 border border-indigo-500/25 rounded-full px-3 py-1 mb-5">
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
          <span className="text-[11px] font-mono font-medium text-indigo-400 uppercase tracking-widest">
            Quick sign-in
          </span>
        </div>

        <h1 className="text-2xl font-bold text-slate-100 tracking-tight leading-tight mb-2">
          Create your developer profile
        </h1>
        <p className="text-[13.5px] text-slate-500 leading-relaxed mb-7">
          Sign in to build and share your tech stack, links, and developer presence.
        </p>

        {/* Divider */}
        <div className="flex items-center gap-3 mb-6">
          <div className="flex-1 h-px bg-indigo-500/15" />
          <span className="text-[11px] font-mono text-slate-600 uppercase tracking-widest">
            Continue with
          </span>
          <div className="flex-1 h-px bg-indigo-500/15" />
        </div>

        <AuthButtons />

        <p className="mt-6 text-center text-xs text-slate-600">
          Sign in anytime with your provider{" "}
          <a href="/login" className="text-indigo-400 hover:text-indigo-300 transition-colors">
            Sign in
          </a>
          {" "}·{" "}
          <a href="/privacy" className="text-indigo-400 hover:text-indigo-300 transition-colors">
            Privacy policy
          </a>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
"use client";

import { signIn } from "next-auth/react";
import GoogleIcon from "../icon/Google";

export default function AuthButtons() {
  return (
    <div className="flex flex-col gap-3 w-full">
      <button
        onClick={() => signIn("google")}
        className="
          w-full flex items-center justify-center gap-2.5
          bg-slate-50 hover:bg-white
          text-slate-800 font-semibold text-sm tracking-tight
          rounded-xl px-5 py-3.5
          border-0 cursor-pointer
          transition-all duration-200
          hover:-translate-y-px hover:shadow-[0_8px_24px_rgba(0,0,0,0.3)]
          active:translate-y-0
        "
      >
        <GoogleIcon />
        Sign in with Google
      </button>
    </div>
  );
}
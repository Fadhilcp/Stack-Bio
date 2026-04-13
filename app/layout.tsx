import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "StackBio",
    template: "%s | StackBio",
  },
  description:
    "Create and share your developer profile with tech stack, links, and projects in one place.",
  keywords: ["developer profile", "portfolio", "tech stack", "bio link"],
  metadataBase: new URL("http://localhost:3000"), // change in production
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-screen bg-[#0A0F1E] text-white flex flex-col">
        
      {/* Background Layer */}
      <div className="fixed inset-0 z-0 bg-[#0A0F1E]">

        {/* Grid */}
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage: `
              linear-gradient(rgba(99,102,241,0.06) 1px, transparent 1px),
              linear-gradient(90deg, rgba(99,102,241,0.06) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
          }}
        />

        {/* Glow */}
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-indigo-500/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-[400px] h-[400px] bg-cyan-400/10 blur-3xl" />

      </div>

      {/* Content */}
      <main className="relative z-10 flex-1">
        {children}
      </main>

      </body>
    </html>
  );
}
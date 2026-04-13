import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import Link from "next/link";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function LandingPage() {
  const session = await auth();
  
  if (session) {
    redirect("/dashboard");
  }
  
  return (
    <main className="relative min-h-screen text-white overflow-hidden">

      <Navbar/>

      {/* Hero Section */}
      <section className="relative z-10 flex flex-col items-center justify-center text-center px-6 mt-20">

        <span className="text-xs uppercase tracking-widest text-indigo-400 mb-4">
          Build your dev identity
        </span>

        <h2 className="text-4xl md:text-5xl font-bold leading-tight max-w-3xl">
          Create your developer profile <br />
          <span className="text-indigo-400">in seconds</span>
        </h2>

        <p className="mt-4 text-slate-400 max-w-xl text-sm md:text-base">
          Showcase your tech stack, social links, and projects in one clean,
          shareable page. No setup, no complexity.
        </p>

        <div className="flex gap-4 mt-8">
          <Link
            href="/register"
            className="px-6 py-3 rounded-xl bg-indigo-500 hover:bg-indigo-600 transition font-medium"
          >
            Get Started
          </Link>

          <a
            href="#features"
            className="px-6 py-3 rounded-xl border border-indigo-500/30 hover:bg-indigo-500/10 transition"
          >
            Learn More
          </a>
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="relative z-10 mt-28 max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-6"
      >
        {[
          {
            title: "Custom Profile",
            desc: "Create your own unique developer page with username-based URL.",
          },
          {
            title: "Tech Stack",
            desc: "Highlight the tools and technologies you use every day.",
          },
          {
            title: "Share Anywhere",
            desc: "Use your link in resumes, portfolios, and social media.",
          },
        ].map((item, i) => (
          <div
            key={i}
            className="bg-gray-900/80 border border-indigo-500/10 p-6 rounded-2xl backdrop-blur-lg hover:border-indigo-500/30 transition"
          >
            <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
            <p className="text-sm text-slate-400">{item.desc}</p>
          </div>
        ))}
      </section>

      {/* CTA Section */}
      <section className="relative z-10 mt-32 text-center px-6">
        <h3 className="text-2xl font-bold">
          Ready to build your profile?
        </h3>

        <p className="text-slate-400 mt-2 text-sm">
          Join now and create your developer identity instantly.
        </p>

        <Link
          href="/register"
          className="inline-block mt-6 px-6 py-3 bg-indigo-500 hover:bg-indigo-600 rounded-xl transition"
        >
          Start Now
        </Link>
      </section>

      {/* Footer */}
      <Footer/>
    </main>
  );
}
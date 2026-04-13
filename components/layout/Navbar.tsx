import Link from "next/link"

const Navbar = () => {
    return (
      <header className="relative z-10 flex items-center justify-between px-6 py-5 max-w-6xl mx-auto">
        <h1 className="text-lg font-bold tracking-tight">
          Stack<span className="text-indigo-400">Bio</span>
        </h1>

        <Link
          href="/register"
          className="text-sm px-4 py-2 rounded-lg bg-indigo-500 hover:bg-indigo-600 transition"
        >
          Get Started
        </Link>
      </header>
    )
}

export default Navbar;
"use client";

import { useSession, signIn, signOut } from "next-auth/react";
import Link from "next/link";
import { Eye, LayoutDashboard, LogOut, LogIn } from "lucide-react";

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="border-b border-[#2a2a2a] bg-[#0a0a0a]/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-purple-600 flex items-center justify-center group-hover:bg-purple-500 transition-colors">
            <Eye className="w-4 h-4 text-white" />
          </div>
          <span className="text-white font-bold text-xl tracking-tight">
            Idea<span className="text-purple-400">Lens</span>
          </span>
        </Link>

        <div className="flex items-center gap-3">
          {session ? (
            <>
              <Link
                href="/dashboard"
                className="flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors px-3 py-2 rounded-lg hover:bg-white/5"
              >
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </Link>
              <div className="flex items-center gap-2">
                {session.user?.image && (
                  <img
                    src={session.user.image}
                    alt={session.user.name || "User"}
                    className="w-8 h-8 rounded-full border border-[#2a2a2a]"
                  />
                )}
                <button
                  onClick={() => signOut()}
                  className="flex items-center gap-2 text-sm text-gray-400 hover:text-red-400 transition-colors px-3 py-2 rounded-lg hover:bg-red-400/5"
                >
                  <LogOut className="w-4 h-4" />
                  Sign out
                </button>
              </div>
            </>
          ) : (
            <button
              onClick={() => signIn("github")}
              className="flex items-center gap-2 text-sm bg-white text-black font-medium px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <LogIn className="w-4 h-4" />
              Sign in with GitHub
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

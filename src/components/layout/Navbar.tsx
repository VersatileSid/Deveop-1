import React from 'react';
import Link from 'next/link';
import { Bell, Sparkles } from 'lucide-react';

export function Navbar() {
  return (
    <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="bg-gradient-to-tr from-indigo-600 via-violet-600 to-pink-500 text-white font-black p-3 rounded-2xl shadow-lg shadow-indigo-500/30 text-xl tracking-wider group-hover:scale-105 transition">
              CSH
            </div>
            <div>
              <span className="font-black text-white text-xl tracking-tight">College Study Hub</span>
              <p className="text-xs text-indigo-400 font-medium flex items-center space-x-1">
                <Sparkles className="w-3 h-3 animate-spin" />
                <span>Next-Gen Academic Notes & Resource Sharing</span>
              </p>
            </div>
          </Link>
        </div>

        <div className="flex items-center space-x-4">
          <div className="hidden md:flex items-center space-x-2 bg-slate-800/80 border border-slate-700/80 px-4 py-2 rounded-2xl text-xs font-semibold text-slate-300">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Sem 5 &bull; CSE Section A</span>
          </div>
          <a
            href="/login"
            className="text-slate-300 hover:text-white font-semibold text-sm px-4 py-2.5 rounded-2xl hover:bg-slate-800 transition"
          >
            Sign In
          </a>
          <a
            href="/register"
            className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold text-sm px-5 py-3 rounded-2xl shadow-lg shadow-indigo-600/30 transition flex items-center space-x-2"
          >
            <span>Register College ID</span>
          </a>
        </div>
      </div>
    </header>
  );
}

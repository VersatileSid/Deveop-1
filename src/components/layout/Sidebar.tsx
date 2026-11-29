import React from 'react';
import Link from 'next/link';
import { Home, BookOpen, Upload, FileText, ShieldCheck, Bookmark, User, Bell } from 'lucide-react';

export function Sidebar() {
  return (
    <aside className="w-72 bg-slate-900 border-r border-slate-800 min-h-[calc(100vh-4rem)] flex flex-col justify-between p-6 text-slate-300">
      <div className="space-y-8">
        {/* User Card snippet */}
        <div className="bg-slate-800/80 p-4 rounded-2xl border border-slate-700 flex items-center space-x-3 shadow-inner">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-violet-600 flex items-center justify-center text-white font-bold text-sm shadow-md">
            AS
          </div>
          <div className="overflow-hidden">
            <h4 className="font-bold text-white text-sm truncate">Alex Student</h4>
            <p className="text-xs text-indigo-400 font-mono truncate">2024-CSE-001</p>
          </div>
        </div>

        <div className="space-y-1.5">
          <p className="text-[11px] font-extrabold text-slate-500 uppercase tracking-wider px-3">Main Menu</p>
          <nav className="space-y-1">
            <Link
              href="/dashboard"
              className="flex items-center space-x-3.5 text-slate-200 hover:bg-indigo-600/15 hover:text-indigo-300 px-4 py-3 rounded-2xl font-semibold text-sm transition group"
            >
              <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition">
                <Home className="w-4 h-4" />
              </div>
              <span>Dashboard Home</span>
            </Link>
            <Link
              href="/materials"
              className="flex items-center space-x-3.5 text-slate-200 hover:bg-indigo-600/15 hover:text-indigo-300 px-4 py-3 rounded-2xl font-semibold text-sm transition group"
            >
              <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition">
                <BookOpen className="w-4 h-4" />
              </div>
              <span>Browse Materials</span>
            </Link>
            <Link
              href="/upload"
              className="flex items-center space-x-3.5 text-slate-200 hover:bg-indigo-600/15 hover:text-indigo-300 px-4 py-3 rounded-2xl font-semibold text-sm transition group"
            >
              <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition">
                <Upload className="w-4 h-4" />
              </div>
              <span>Upload Material</span>
            </Link>
            <Link
              href="/my-materials"
              className="flex items-center space-x-3.5 text-slate-200 hover:bg-indigo-600/15 hover:text-indigo-300 px-4 py-3 rounded-2xl font-semibold text-sm transition group"
            >
              <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition">
                <FileText className="w-4 h-4" />
              </div>
              <span>My Uploads</span>
            </Link>
          </nav>
        </div>

        <div className="space-y-1.5 pt-2 border-t border-slate-800">
          <p className="text-[11px] font-extrabold text-slate-500 uppercase tracking-wider px-3">Administration</p>
          <nav className="space-y-1">
            <Link
              href="/admin/approvals"
              className="flex items-center space-x-3.5 text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 px-4 py-3 rounded-2xl font-semibold text-sm transition border border-amber-500/20 group"
            >
              <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 group-hover:bg-amber-500 group-hover:text-slate-950 transition">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <span>Approval Queue</span>
            </Link>
          </nav>
        </div>
      </div>

      <div className="pt-6 border-t border-slate-800">
        <a
          href="/login"
          className="w-full flex items-center justify-center space-x-2 bg-slate-800 hover:bg-rose-500/20 text-slate-300 hover:text-rose-300 border border-slate-700 hover:border-rose-500/30 px-4 py-3 rounded-2xl font-semibold text-sm transition shadow"
        >
          <span>Sign Out / Switch Account</span>
        </a>
      </div>
    </aside>
  );
}

'use client';

import React from 'react';
import { Search, Moon, Sun, Plus, ShieldCheck, GraduationCap } from 'lucide-react';

interface NavbarProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  darkMode: boolean;
  setDarkMode: (dm: boolean) => void;
  onOpenUpload: () => void;
  onReturnToIdEntry: () => void;
  studentInfo: { collegeId: string; fullName: string; branch: string; section: string; semester: number };
}

export function Navbar({
  searchQuery,
  setSearchQuery,
  darkMode,
  setDarkMode,
  onOpenUpload,
  onReturnToIdEntry,
  studentInfo,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-[#1E293B]/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-[#2563EB] text-white flex items-center justify-center font-black text-lg shadow-md shadow-blue-500/20">
            CS
          </div>
          <div>
            <span className="font-extrabold text-base sm:text-lg tracking-tight">College Study Hub</span>
            <div className="flex items-center space-x-1.5">
              <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                {studentInfo.fullName}
              </span>
              <span className="text-[10px] font-mono font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-1.5 py-0.5 rounded">
                {studentInfo.branch} &bull; S{studentInfo.semester}
              </span>
            </div>
          </div>
        </div>

        <div className="flex-1 max-w-md hidden md:block relative">
          <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by title, subject, topic, or uploader..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB] transition"
          />
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            title="Toggle Dark Mode"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
          </button>

          <button
            onClick={onOpenUpload}
            className="bg-[#2563EB] hover:bg-blue-700 text-white font-bold text-sm px-4 py-2.5 rounded-xl shadow-md shadow-blue-600/20 transition flex items-center space-x-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Upload Material</span>
          </button>

          <button
            onClick={onReturnToIdEntry}
            className="hidden sm:inline-flex text-xs font-bold text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 px-3 py-2.5 rounded-xl transition"
            title="Switch Student ID"
          >
            Switch ID
          </button>
        </div>

      </div>
    </header>
  );
}

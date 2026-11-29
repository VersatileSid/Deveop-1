'use client';

import React, { useState } from 'react';
import { BookOpen, ShieldCheck, ArrowRight, Sparkles, GraduationCap, User, CheckCircle2 } from 'lucide-react';

interface CollegeIdEntryViewProps {
  onEnterPortal: (studentInfo: { collegeId: string; fullName: string; branch: string; section: string; semester: number }) => void;
  onPreviewDashboard: () => void;
}

export function CollegeIdEntryView({ onEnterPortal, onPreviewDashboard }: CollegeIdEntryViewProps) {
  const [collegeId, setCollegeId] = useState('2024-CSE-001');
  const [fullName, setFullName] = useState('Alex Student');
  const [branch, setBranch] = useState('CSE');
  const [section, setSection] = useState('A');
  const [semester, setSemester] = useState(5);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!collegeId.trim() || !fullName.trim()) {
      setError('Please provide your College ID and Full Name.');
      return;
    }
    setError('');
    onEnterPortal({ collegeId, fullName, branch, section, semester });
  };

  return (
    <div className="min-h-screen bg-[#F8F9FB] dark:bg-[#0F172A] text-[#0F172A] dark:text-slate-100 flex flex-col justify-between transition-colors">
      <div className="max-w-4xl mx-auto px-4 py-16 sm:py-24 flex-1 flex flex-col justify-center items-center">
        
        <div className="text-center space-y-4 mb-10 max-w-2xl">
          <div className="inline-flex items-center space-x-2 bg-blue-50 dark:bg-blue-950/60 text-[#2563EB] dark:text-blue-400 border border-blue-200 dark:border-blue-800 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Secure College Study Portal</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Branch-Wise Study Material & <span className="text-[#2563EB] dark:text-blue-500">Academic Repository</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Enter your College ID and academic details below to access verified notes, PYQs, lab manuals, and slides, or preview the dashboard instantly.
          </p>
        </div>

        <div className="w-full max-w-md bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-xl shadow-slate-200/50 dark:shadow-none space-y-6">
          <div className="flex items-center space-x-3 pb-4 border-b border-slate-100 dark:border-slate-800">
            <div className="w-10 h-10 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-bold shadow-md shadow-blue-600/20">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base">Student Verification</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Access authenticated branch notes</p>
            </div>
          </div>

          {error && (
            <div className="bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 text-xs p-3.5 rounded-xl font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                placeholder="e.g. Alex Student"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                College ID
              </label>
              <input
                type="text"
                required
                value={collegeId}
                onChange={(e) => setCollegeId(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm font-mono font-semibold focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                placeholder="e.g. 2024-CSE-001"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  Branch
                </label>
                <select
                  value={branch}
                  onChange={(e) => setBranch(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                >
                  <option value="CSE">CSE</option>
                  <option value="IT">IT</option>
                  <option value="ECE">ECE</option>
                  <option value="ME">ME</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  Section
                </label>
                <select
                  value={section}
                  onChange={(e) => setSection(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                >
                  <option value="A">Sec A</option>
                  <option value="B">Sec B</option>
                  <option value="C">Sec C</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  Semester
                </label>
                <select
                  value={semester}
                  onChange={(e) => setSemester(Number(e.target.value))}
                  className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                    <option key={s} value={s}>Sem {s}</option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-2 bg-[#2563EB] hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl text-sm shadow-lg shadow-blue-600/25 transition flex items-center justify-center space-x-2"
            >
              <span>Enter Study Portal</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 text-center">
            <button
              onClick={onPreviewDashboard}
              className="text-xs font-bold text-[#2563EB] dark:text-blue-400 hover:underline inline-flex items-center space-x-1"
            >
              <span>Instant Preview Dashboard &rarr;</span>
            </button>
          </div>

        </div>
      </div>

      <footer className="py-6 text-center text-xs text-slate-500 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800">
        College Study Hub &bull; Academic Editorial Light & Dark UI
      </footer>
    </div>
  );
}

import React from 'react';
import Link from 'next/link';
import { BookOpen, ShieldCheck, Upload, FileSearch, Sparkles, ArrowRight } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col justify-between bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-900 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="text-center max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center space-x-2 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-inner">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
            <span>Verified College Students Only</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-tight">
            Branch-Wise Study Materials & <span className="bg-gradient-to-r from-indigo-400 via-purple-300 to-pink-400 bg-clip-text text-transparent">Smart Reading Portal</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 font-normal">
            Register securely with your College ID and email OTP. Access verified notes, previous year questions (PYQs), lab manuals, assignments, and slides instantly.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/register"
              className="w-full sm:w-auto bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-semibold text-base px-8 py-4 rounded-2xl shadow-xl shadow-indigo-600/30 transition flex items-center justify-center space-x-2 group"
            >
              <span>Register with College ID</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </Link>
            <Link
              href="/login"
              className="w-full sm:w-auto bg-slate-800/80 hover:bg-slate-800 text-slate-200 border border-slate-700 font-semibold text-base px-8 py-4 rounded-2xl transition flex items-center justify-center space-x-2 shadow-lg"
            >
              <span>Sign In</span>
            </Link>
            <Link
              href="/dashboard"
              className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-base px-8 py-4 rounded-2xl shadow-xl shadow-emerald-600/35 transition flex items-center justify-center space-x-2"
            >
              <span>Launch Demo &rarr;</span>
            </Link>
          </div>
        </div>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-slate-800/60 backdrop-blur-xl p-8 rounded-3xl border border-slate-700/80 shadow-2xl space-y-4 hover:border-indigo-500/50 transition group">
            <div className="w-14 h-14 bg-indigo-600/20 rounded-2xl flex items-center justify-center text-indigo-400 border border-indigo-500/30 group-hover:scale-110 transition">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-white">Secure College ID & OTP</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Strict verification with college email OTP ensures only legitimate students of your institution gain access.
            </p>
          </div>

          <div className="bg-slate-800/60 backdrop-blur-xl p-8 rounded-3xl border border-slate-700/80 shadow-2xl space-y-4 hover:border-purple-500/50 transition group">
            <div className="w-14 h-14 bg-purple-600/20 rounded-2xl flex items-center justify-center text-purple-400 border border-purple-500/30 group-hover:scale-110 transition">
              <FileSearch className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-white">Branch & Section Filtering</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Filter materials by branch, section, semester, subject, and type with built-in interactive PDF reader.
            </p>
          </div>

          <div className="bg-slate-800/60 backdrop-blur-xl p-8 rounded-3xl border border-slate-700/80 shadow-2xl space-y-4 hover:border-pink-500/50 transition group">
            <div className="w-14 h-14 bg-pink-600/20 rounded-2xl flex items-center justify-center text-pink-400 border border-pink-500/30 group-hover:scale-110 transition">
              <Upload className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-white">Moderated Community Uploads</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Contribute study materials to help peers. All uploads pass through an admin moderation queue to maintain quality.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

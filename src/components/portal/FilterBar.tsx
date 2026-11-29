'use client';

import React from 'react';
import { Filter, X, Tag } from 'lucide-react';

interface FilterBarProps {
  branch: string;
  setBranch: (b: string) => void;
  section: string;
  setSection: (s: string) => void;
  semester: string;
  setSemester: (sem: string) => void;
  subject: string;
  setSubject: (sub: string) => void;
  materialType: string;
  setMaterialType: (t: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  availableSubjects: string[];
  clearAllFilters: () => void;
}

export function FilterBar({
  branch,
  setBranch,
  section,
  setSection,
  semester,
  setSemester,
  subject,
  setSubject,
  materialType,
  setMaterialType,
  searchQuery,
  setSearchQuery,
  availableSubjects,
  clearAllFilters,
}: FilterBarProps) {
  const hasActiveFilters =
    branch !== 'ALL' ||
    section !== 'ALL' ||
    semester !== 'ALL' ||
    subject !== 'ALL' ||
    materialType !== 'ALL' ||
    searchQuery.trim() !== '';

  return (
    <section className="bg-white dark:bg-[#1E293B] p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 transition-colors">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2 text-sm font-extrabold">
          <Filter className="w-4 h-4 text-[#2563EB]" />
          <span>Branch & Subject Filters</span>
        </div>

        {hasActiveFilters && (
          <button
            onClick={clearAllFilters}
            className="text-xs font-bold text-rose-600 dark:text-rose-400 hover:underline flex items-center space-x-1"
          >
            <X className="w-3.5 h-3.5" />
            <span>Clear all filters</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {/* Branch */}
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
            Branch
          </label>
          <select
            value={branch}
            onChange={(e) => setBranch(e.target.value)}
            className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
          >
            <option value="ALL">All Branches</option>
            <option value="CSE">CSE</option>
            <option value="IT">IT</option>
            <option value="ECE">ECE</option>
            <option value="ME">ME</option>
          </select>
        </div>

        {/* Section */}
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
            Section
          </label>
          <select
            value={section}
            onChange={(e) => setSection(e.target.value)}
            className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
          >
            <option value="ALL">All Sections</option>
            <option value="A">Section A</option>
            <option value="B">Section B</option>
            <option value="C">Section C</option>
          </select>
        </div>

        {/* Semester */}
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
            Semester
          </label>
          <select
            value={semester}
            onChange={(e) => setSemester(e.target.value)}
            className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
          >
            <option value="ALL">All Semesters</option>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
              <option key={s} value={s}>Sem {s}</option>
            ))}
          </select>
        </div>

        {/* Subject */}
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
            Subject
          </label>
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
          >
            <option value="ALL">All Subjects</option>
            {availableSubjects.map((sub) => (
              <option key={sub} value={sub}>{sub}</option>
            ))}
          </select>
        </div>

        {/* Material Type */}
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
            Material Type
          </label>
          <select
            value={materialType}
            onChange={(e) => setMaterialType(e.target.value)}
            className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
          >
            <option value="ALL">All Types</option>
            <option value="Notes">Notes</option>
            <option value="PYQs">PYQs</option>
            <option value="Lab/Assignments">Lab/Assignments</option>
            <option value="Slides">Slides</option>
          </select>
        </div>
      </div>

      {/* Active Filter Chips */}
      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          <span className="text-xs font-semibold text-slate-400 mr-1 flex items-center space-x-1">
            <Tag className="w-3 h-3" />
            <span>Active Filters:</span>
          </span>

          {branch !== 'ALL' && (
            <span className="inline-flex items-center space-x-1 text-xs font-mono font-bold bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 border border-blue-200 dark:border-blue-800 px-2.5 py-1 rounded-lg">
              <span>Branch: {branch}</span>
              <button onClick={() => setBranch('ALL')} className="hover:text-blue-950"><X className="w-3 h-3" /></button>
            </span>
          )}

          {section !== 'ALL' && (
            <span className="inline-flex items-center space-x-1 text-xs font-mono font-bold bg-purple-50 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300 border border-purple-200 dark:border-purple-800 px-2.5 py-1 rounded-lg">
              <span>Sec: {section}</span>
              <button onClick={() => setSection('ALL')} className="hover:text-purple-950"><X className="w-3 h-3" /></button>
            </span>
          )}

          {semester !== 'ALL' && (
            <span className="inline-flex items-center space-x-1 text-xs font-mono font-bold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 px-2.5 py-1 rounded-lg">
              <span>Sem: {semester}</span>
              <button onClick={() => setSemester('ALL')} className="hover:text-emerald-950"><X className="w-3 h-3" /></button>
            </span>
          )}

          {subject !== 'ALL' && (
            <span className="inline-flex items-center space-x-1 text-xs font-bold bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-200 dark:border-amber-800 px-2.5 py-1 rounded-lg">
              <span>Subject: {subject}</span>
              <button onClick={() => setSubject('ALL')} className="hover:text-amber-950"><X className="w-3 h-3" /></button>
            </span>
          )}

          {materialType !== 'ALL' && (
            <span className="inline-flex items-center space-x-1 text-xs font-bold bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 px-2.5 py-1 rounded-lg">
              <span>Type: {materialType}</span>
              <button onClick={() => setMaterialType('ALL')} className="hover:text-indigo-950"><X className="w-3 h-3" /></button>
            </span>
          )}

          {searchQuery.trim() !== '' && (
            <span className="inline-flex items-center space-x-1 text-xs font-bold bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-700 px-2.5 py-1 rounded-lg">
              <span>Query: &quot;{searchQuery}&quot;</span>
              <button onClick={() => setSearchQuery('')} className="hover:text-slate-950"><X className="w-3 h-3" /></button>
            </span>
          )}
        </div>
      )}
    </section>
  );
}

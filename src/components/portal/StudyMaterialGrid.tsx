'use client';

import React from 'react';
import { StudyMaterial } from '@/data/mockMaterials';
import { ArrowUpRight, FileText, User, Calendar, Download } from 'lucide-react';

interface StudyMaterialGridProps {
  materials: StudyMaterial[];
  onSelectMaterial: (item: StudyMaterial) => void;
  onResetFilters: () => void;
}

export function StudyMaterialGrid({ materials, onSelectMaterial, onResetFilters }: StudyMaterialGridProps) {
  const badgeColor = (type: StudyMaterial['type']) => {
    switch (type) {
      case 'Notes':
        return 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800';
      case 'PYQs':
        return 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/60 dark:text-purple-300 dark:border-purple-800';
      case 'Lab/Assignments':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800';
      case 'Slides':
        return 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300';
    }
  };

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-black tracking-tight">Study Materials ({materials.length})</h2>
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
          Showing matching repository records
        </span>
      </div>

      {materials.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {materials.map((item) => (
            <div
              key={item.id}
              className="bg-white dark:bg-[#1E293B] rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm hover:shadow-lg transition flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-bold px-3 py-1 rounded-lg border ${badgeColor(item.type)}`}>
                    {item.type}
                  </span>
                  <span className="font-mono text-[11px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2.5 py-1 rounded-lg">
                    {item.branch} &bull; Sec {item.section} &bull; S{item.semester}
                  </span>
                </div>

                <h3
                  onClick={() => onSelectMaterial(item)}
                  className="font-extrabold text-base leading-snug group-hover:text-[#2563EB] dark:group-hover:text-blue-400 transition cursor-pointer line-clamp-2"
                >
                  {item.title}
                </h3>

                <p className="text-xs font-bold text-[#2563EB] dark:text-blue-400">
                  Subject: {item.subject}
                </p>

                <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                  {item.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {item.topicTags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-mono font-semibold bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 px-2 py-0.5 rounded"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                <div className="space-y-0.5">
                  <div className="text-slate-500 dark:text-slate-400 flex items-center space-x-1">
                    <User className="w-3 h-3 text-slate-400" />
                    <span className="font-semibold text-slate-700 dark:text-slate-300">{item.uploaderName}</span>
                  </div>
                  <div className="text-[10px] text-slate-400 font-mono">
                    {item.uploadDate} &bull; {item.fileSize}
                  </div>
                </div>

                <button
                  onClick={() => onSelectMaterial(item)}
                  className="bg-slate-100 dark:bg-slate-800 hover:bg-[#2563EB] hover:text-white dark:hover:bg-[#2563EB] text-slate-800 dark:text-slate-200 font-bold px-4 py-2.5 rounded-xl transition flex items-center space-x-1 shadow-sm"
                >
                  <span>Read</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white dark:bg-[#1E293B] rounded-2xl border border-slate-200 dark:border-slate-800 p-16 text-center space-y-4 shadow-sm">
          <FileText className="w-16 h-16 text-slate-300 dark:text-slate-600 mx-auto" />
          <h3 className="text-lg font-black">No matching study materials</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
            We couldn&apos;t find any records matching your selected branch, section, semester, subject, or search query.
          </p>
          <button
            onClick={onResetFilters}
            className="bg-[#2563EB] text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-md transition"
          >
            Reset All Filters
          </button>
        </div>
      )}
    </section>
  );
}

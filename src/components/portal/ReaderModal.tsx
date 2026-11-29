'use client';

import React, { useState, useEffect } from 'react';
import { StudyMaterial } from '@/data/mockMaterials';
import { X, ThumbsUp, Flag, Download, FileText, User, Calendar, CheckCircle2 } from 'lucide-react';

interface ReaderModalProps {
  material: StudyMaterial | null;
  onClose: () => void;
}

export function ReaderModal({ material, onClose }: ReaderModalProps) {
  const [helpfulCount, setHelpfulCount] = useState(0);
  const [hasVoted, setHasVoted] = useState(false);
  const [flagged, setFlagged] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  useEffect(() => {
    if (material) {
      setHelpfulCount(material.helpfulCount);
      setHasVoted(false);
      setFlagged(material.flagged);
      setDownloadSuccess(false);
    }
  }, [material]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!material) return null;

  const handleHelpfulToggle = () => {
    if (!hasVoted) {
      setHelpfulCount(helpfulCount + 1);
      setHasVoted(true);
    } else {
      setHelpfulCount(helpfulCount - 1);
      setHasVoted(false);
    }
  };

  const handleDownload = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      setDownloadSuccess(true);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div
        className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-3xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center space-x-2.5">
              <span className="text-xs font-bold px-3 py-1 rounded-lg bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                {material.type}
              </span>
              <span className="font-mono text-xs font-bold bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-lg">
                {material.branch} &bull; Sec {material.section} &bull; Sem {material.semester}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white leading-tight">
              {material.title}
            </h2>
            <p className="text-xs font-bold text-[#2563EB] dark:text-blue-400">
              Subject: {material.subject}
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Metadata Bar */}
          <div className="flex flex-wrap items-center justify-between text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-900/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 gap-3">
            <div className="flex items-center space-x-2">
              <div className="w-7 h-7 rounded-xl bg-[#2563EB] text-white flex items-center justify-center font-bold text-xs">
                {material.uploaderName[0]}
              </div>
              <div>
                <span className="font-bold text-slate-800 dark:text-slate-200">{material.uploaderName}</span>
                <span className="text-[10px] font-mono ml-1.5 opacity-85">({material.uploaderCollegeId})</span>
              </div>
            </div>

            <div className="flex items-center space-x-4 font-mono text-[11px]">
              <span>Uploaded: {material.uploadDate}</span>
              <span>Size: {material.fileSize}</span>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Overview / Abstract</h4>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {material.description}
            </p>
          </div>

          {/* Document Preview Box */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Document Content Preview</h4>
              <span className="text-[10px] font-mono font-semibold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-800">
                {material.fileName}
              </span>
            </div>

            <div className="bg-slate-900 text-slate-100 p-6 rounded-2xl font-mono text-xs leading-relaxed overflow-x-auto shadow-inner border border-slate-800">
              <pre className="whitespace-pre-wrap font-mono">{material.previewContent}</pre>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-6 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3 w-full sm:w-auto">
            <button
              onClick={handleHelpfulToggle}
              className={`flex-1 sm:flex-none inline-flex items-center justify-center space-x-2 text-xs font-bold px-4 py-2.5 rounded-xl border transition shadow-sm ${
                hasVoted
                  ? 'bg-[#2563EB] text-white border-[#2563EB] shadow-blue-600/20'
                  : 'bg-white dark:bg-[#1E293B] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <ThumbsUp className="w-4 h-4" />
              <span>Helpful ({helpfulCount})</span>
            </button>

            <button
              onClick={() => setFlagged(!flagged)}
              className={`flex-1 sm:flex-none inline-flex items-center justify-center space-x-2 text-xs font-bold px-4 py-2.5 rounded-xl border transition shadow-sm ${
                flagged
                  ? 'bg-rose-600 text-white border-rose-600'
                  : 'bg-white dark:bg-[#1E293B] text-rose-600 dark:text-rose-400 border-slate-200 dark:border-slate-700 hover:bg-rose-50 dark:hover:bg-rose-950/40'
              }`}
            >
              <Flag className="w-4 h-4" />
              <span>{flagged ? 'Reported' : 'Report'}</span>
            </button>
          </div>

          <div className="flex items-center space-x-3 w-full sm:w-auto">
            {downloadSuccess ? (
              <div className="flex-1 sm:flex-none inline-flex items-center justify-center space-x-2 text-xs font-bold bg-emerald-600 text-white px-5 py-2.5 rounded-xl">
                <CheckCircle2 className="w-4 h-4" />
                <span>Downloaded Successfully</span>
              </div>
            ) : (
              <button
                onClick={handleDownload}
                disabled={downloading}
                className="flex-1 sm:flex-none bg-[#2563EB] hover:bg-blue-700 text-white font-bold text-xs px-6 py-3 rounded-xl shadow-md transition flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                <Download className="w-4 h-4" />
                <span>{downloading ? 'Downloading...' : 'Download File'}</span>
              </button>
            )}

            <button
              onClick={onClose}
              className="px-5 py-3 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-xl transition"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

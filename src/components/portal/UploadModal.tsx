'use client';

import React, { useState, useEffect } from 'react';
import { StudyMaterial } from '@/data/mockMaterials';
import { X, Upload, CheckCircle2, AlertCircle, FileText } from 'lucide-react';

interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddMaterial: (newItem: StudyMaterial) => void;
  studentInfo: { collegeId: string; fullName: string; branch: string; section: string; semester: number };
  availableSubjects: string[];
}

export function UploadModal({ isOpen, onClose, onAddMaterial, studentInfo, availableSubjects }: UploadModalProps) {
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState(availableSubjects[0] || 'Data Structures');
  const [branch, setBranch] = useState<StudyMaterial['branch']>( (studentInfo.branch as any) || 'CSE' );
  const [section, setSection] = useState<StudyMaterial['section']>( (studentInfo.section as any) || 'A' );
  const [semester, setSemester] = useState(studentInfo.semester || 5);
  const [type, setType] = useState<StudyMaterial['type']>('Notes');
  const [topicTagsInput, setTopicTagsInput] = useState('');
  const [description, setDescription] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !subject.trim() || !description.trim()) {
      setError('Please fill in all required fields (Title, Subject, Description).');
      return;
    }

    setSubmitting(true);
    setError('');

    setTimeout(() => {
      const topicTags = topicTagsInput
        ? topicTagsInput.split(',').map((t) => t.trim()).filter(Boolean)
        : ['General', subject];

      const newItem: StudyMaterial = {
        id: `uploaded-${Date.now()}`,
        title: title.trim(),
        subject: subject.trim(),
        branch,
        section,
        semester: Number(semester),
        type,
        topicTags,
        uploaderName: studentInfo.fullName,
        uploaderCollegeId: studentInfo.collegeId,
        uploadDate: 'Just now',
        fileSize: selectedFile ? `${(selectedFile.size / (1024 * 1024)).toFixed(1)} MB` : '2.4 MB',
        fileName: selectedFile ? selectedFile.name : 'uploaded_document.pdf',
        description: description.trim(),
        previewContent: `[Simulated Document Preview for ${title}]\n\n- Uploaded by: ${studentInfo.fullName} (${studentInfo.collegeId})\n- Branch: ${branch}, Section ${section}, Semester ${semester}\n- Content verified for academic distribution.`,
        helpfulCount: 0,
        flagged: false,
      };

      onAddMaterial(newItem);
      setSubmitting(false);
      onClose();

      // Reset form
      setTitle('');
      setDescription('');
      setTopicTagsInput('');
      setSelectedFile(null);
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div
        className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-3xl max-w-2xl w-full max-h-[95vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="space-y-1">
            <h2 className="text-xl font-black text-slate-900 dark:text-white">Upload Study Material</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Contribute notes, PYQs, assignments, or slides to your branch repository
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5 flex-1">
          {error && (
            <div className="bg-rose-50 dark:bg-rose-950/45 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 text-xs p-3.5 rounded-xl font-bold flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              Material Title *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Unit 3 Trees & Graphs Comprehensive Notes"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Branch *
              </label>
              <select
                value={branch}
                onChange={(e) => setBranch(e.target.value as any)}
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
                Section *
              </label>
              <select
                value={section}
                onChange={(e) => setSection(e.target.value as any)}
                className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              >
                <option value="A">Section A</option>
                <option value="B">Section B</option>
                <option value="C">Section C</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Semester *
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Subject *
              </label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              >
                {availableSubjects.map((sub) => (
                  <option key={sub} value={sub}>{sub}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Material Type *
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as any)}
                className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              >
                <option value="Notes">Notes</option>
                <option value="PYQs">PYQs</option>
                <option value="Lab/Assignments">Lab/Assignments</option>
                <option value="Slides">Slides</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              Topic Tags (Comma separated)
            </label>
            <input
              type="text"
              value={topicTagsInput}
              onChange={(e) => setTopicTagsInput(e.target.value)}
              placeholder="e.g. Trees, AVL, Sorting, Complexity"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              Description *
            </label>
            <textarea
              required
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief summary of what this material covers..."
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              File Picker / Dropzone
            </label>
            <div className="mt-1 flex justify-center px-6 pt-6 pb-6 border-2 border-slate-200 dark:border-slate-700 border-dashed rounded-2xl hover:border-[#2563EB] transition bg-slate-50/50 dark:bg-slate-900/50">
              <div className="space-y-2 text-center">
                <Upload className="mx-auto h-10 w-10 text-slate-400" />
                <div className="flex text-xs text-slate-600 dark:text-slate-400 justify-center">
                  <label className="relative cursor-pointer rounded-md font-bold text-[#2563EB] dark:text-blue-400 hover:underline">
                    <span>Select file</span>
                    <input
                      type="file"
                      onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                      className="sr-only"
                    />
                  </label>
                  <p className="pl-1">or drag & drop</p>
                </div>
                <p className="text-[11px] font-mono text-slate-500">
                  {selectedFile ? (
                    <strong className="text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded-lg border border-emerald-200 dark:border-emerald-800">
                      {selectedFile.name} ({(selectedFile.size / (1024 * 1024)).toFixed(1)} MB)
                    </strong>
                  ) : (
                    'PDF, DOCX, PPTX up to 25MB'
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* Footer actions inside form */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="bg-[#2563EB] hover:bg-blue-700 text-white font-bold text-xs px-6 py-3 rounded-xl shadow-md transition disabled:opacity-50"
            >
              {submitting ? 'Publishing...' : 'Publish Material'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

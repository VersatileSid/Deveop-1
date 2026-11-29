'use client';

import React, { useState } from 'react';
import { BRANCHES, SECTIONS, SEMESTERS, MATERIAL_TYPES, SUBJECTS_BY_BRANCH } from '@/lib/constants/branches';
import { useRouter } from 'next/navigation';
import { Upload, CheckCircle2, AlertCircle, FileCheck } from 'lucide-react';

export default function UploadMaterialPage() {
  const [profile, setProfile] = useState({
    college_id: '2024-CSE-001',
    branch: 'CSE',
  });
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [branch, setBranch] = useState('CSE');
  const [section, setSection] = useState('A');
  const [semester, setSemester] = useState(5);
  const [subject, setSubject] = useState(SUBJECTS_BY_BRANCH['CSE'][0]);
  const [materialType, setMaterialType] = useState('Notes');
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const router = useRouter();

  const handleBranchChange = (newBranch: string) => {
    setBranch(newBranch);
    if (SUBJECTS_BY_BRANCH[newBranch]?.[0]) {
      setSubject(SUBJECTS_BY_BRANCH[newBranch][0]);
    }
  };

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => {
        router.push('/my-materials');
      }, 1500);
    }, 1200);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-12">
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-2xl shadow-slate-200/50">
        <span className="bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
          Peer Contribution
        </span>
        <h1 className="text-3xl font-black text-slate-900 mt-2">Upload Study Material</h1>
        <p className="text-sm text-slate-500 mt-1">
          Contribute notes, PYQs, assignments, or slides. Uploads enter an admin moderation queue before publication.
        </p>
      </div>

      {success ? (
        <div className="bg-emerald-50 border border-emerald-200 p-12 rounded-3xl text-center space-y-4 shadow-xl">
          <div className="w-16 h-16 bg-emerald-600 text-white rounded-3xl flex items-center justify-center mx-auto shadow-lg shadow-emerald-600/30">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-black text-emerald-900">Upload Successfully Submitted!</h2>
          <p className="text-sm text-emerald-700 font-medium">
            Your material has been routed to the moderation approval queue. Redirecting to your uploads...
          </p>
        </div>
      ) : (
        <form onSubmit={handleUpload} className="bg-white p-10 rounded-3xl border border-slate-200 shadow-2xl shadow-slate-200/50 space-y-6">
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                Material Title
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-3.5 border border-slate-200 rounded-2xl text-sm focus:ring-2 focus:ring-indigo-500 bg-slate-50 font-medium"
                placeholder="e.g. Unit 3 Trees & Graphs Comprehensive Notes"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                Description / Topics Covered
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-4 py-3.5 border border-slate-200 rounded-2xl text-sm focus:ring-2 focus:ring-indigo-500 bg-slate-50 font-medium"
                placeholder="Brief summary of what's inside this material..."
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Branch
                </label>
                <select
                  value={branch}
                  onChange={(e) => handleBranchChange(e.target.value)}
                  className="w-full p-3.5 border border-slate-200 rounded-2xl text-sm bg-slate-50 font-medium focus:ring-2 focus:ring-indigo-500"
                >
                  {BRANCHES.map((b) => (
                    <option key={b.id} value={b.id}>{b.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Section
                </label>
                <select
                  value={section}
                  onChange={(e) => setSection(e.target.value)}
                  className="w-full p-3.5 border border-slate-200 rounded-2xl text-sm bg-slate-50 font-medium focus:ring-2 focus:ring-indigo-500"
                >
                  {SECTIONS.map((s) => (
                    <option key={s} value={s}>{s === 'ALL' ? 'All Sections' : `Section ${s}`}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Semester
                </label>
                <select
                  value={semester}
                  onChange={(e) => setSemester(Number(e.target.value))}
                  className="w-full p-3.5 border border-slate-200 rounded-2xl text-sm bg-slate-50 font-medium focus:ring-2 focus:ring-indigo-500"
                >
                  {SEMESTERS.map((sem) => (
                    <option key={sem} value={sem}>Sem {sem}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Subject
                </label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full p-3.5 border border-slate-200 rounded-2xl text-sm bg-slate-50 font-medium focus:ring-2 focus:ring-indigo-500"
                >
                  {SUBJECTS_BY_BRANCH[branch]?.map((sub) => (
                    <option key={sub} value={sub}>{sub}</option>
                  )) || <option value={subject}>{subject}</option>}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Material Type
                </label>
                <select
                  value={materialType}
                  onChange={(e) => setMaterialType(e.target.value)}
                  className="w-full p-3.5 border border-slate-200 rounded-2xl text-sm bg-slate-50 font-medium focus:ring-2 focus:ring-indigo-500"
                >
                  {MATERIAL_TYPES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                Upload Document (PDF, DOCX, PPTX - Max 25MB)
              </label>
              <div className="mt-1 flex justify-center px-6 pt-8 pb-8 border-2 border-slate-200 border-dashed rounded-3xl hover:border-indigo-500 transition bg-slate-50/50">
                <div className="space-y-3 text-center">
                  <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto shadow">
                    <Upload className="w-7 h-7" />
                  </div>
                  <div className="flex text-sm text-slate-600 justify-center">
                    <label className="relative cursor-pointer rounded-md font-bold text-indigo-600 hover:text-indigo-500">
                      <span>Browse local files</span>
                      <input
                        type="file"
                        required
                        onChange={(e) => setFile(e.target.files?.[0] || null)}
                        className="sr-only"
                      />
                    </label>
                    <p className="pl-1">or drag and drop here</p>
                  </div>
                  <p className="text-xs font-semibold text-slate-400">
                    {file ? <strong className="text-indigo-600 bg-indigo-50 px-3 py-1 rounded-lg border border-indigo-200">{file.name}</strong> : 'PDF, DOC, PPT up to 25MB'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold py-4 rounded-2xl text-base shadow-xl shadow-indigo-600/30 transition disabled:opacity-50"
          >
            {loading ? 'Uploading Securely...' : 'Submit Material for Review'}
          </button>
        </form>
      )}
    </div>
  );
}

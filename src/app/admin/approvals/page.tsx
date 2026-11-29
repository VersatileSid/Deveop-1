'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShieldCheck, CheckCircle2, XCircle, Eye } from 'lucide-react';

export default function AdminApprovalsPage() {
  const [pendingMaterials, setPendingMaterials] = useState([
    {
      id: 'demo-5',
      title: 'Artificial Intelligence - Neural Networks & PyTorch Primer',
      branch: 'AI',
      semester: 6,
      subject: 'Deep Learning',
      material_type: 'Notes',
      uploader_college_id: '2024-CSE-001',
      profiles: { full_name: 'Alex Student' },
    },
    {
      id: 'demo-6',
      title: 'Computer Networks - Wireless & Mobile Computing Assignment 2',
      branch: 'CSE',
      semester: 6,
      subject: 'Computer Networks',
      material_type: 'Assignment',
      uploader_college_id: '2024-CSE-088',
      profiles: { full_name: 'Dr. Anita Roy' },
    },
  ]);

  const [reports, setReports] = useState([
    {
      id: 'rep-1',
      study_materials: { title: 'Old 2021 Quantum Computing Notes (Outdated syllabus)', file_url: '#' },
      reason: 'Outdated syllabus for current 2026 curriculum batch.',
    },
  ]);

  const [rejectModalId, setRejectModalId] = useState<string | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');

  const handleApprove = (id: string) => {
    setPendingMaterials(pendingMaterials.filter((m) => m.id !== id));
  };

  const handleRejectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rejectModalId) return;
    setPendingMaterials(pendingMaterials.filter((m) => m.id !== rejectModalId));
    setRejectModalId(null);
    setRejectionReason('');
  };

  const handleResolveReport = (reportId: string) => {
    setReports(reports.filter((r) => r.id !== reportId));
  };

  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-12">
      <div className="bg-gradient-to-r from-amber-500 via-amber-600 to-orange-600 text-slate-950 p-8 rounded-3xl shadow-2xl flex items-center space-x-5">
        <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-slate-950 shadow-inner">
          <ShieldCheck className="w-8 h-8" />
        </div>
        <div>
          <span className="bg-white/30 text-slate-950 text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
            Moderation Control Center
          </span>
          <h1 className="text-3xl font-black mt-2">Moderator & Admin Portal</h1>
          <p className="text-sm font-semibold opacity-90 mt-0.5">Review pending study material uploads and community reports.</p>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-extrabold text-slate-900">Pending Upload Approvals ({pendingMaterials.length})</h2>

        {pendingMaterials.length > 0 ? (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl shadow-slate-200/50 divide-y divide-slate-100">
            {pendingMaterials.map((mat) => (
              <div key={mat.id} className="p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                <div className="space-y-2">
                  <div className="flex items-center space-x-3">
                    <span className="bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-bold px-3 py-1 rounded-xl">
                      {mat.material_type}
                    </span>
                    <span className="text-xs font-semibold text-slate-400">
                      {mat.branch} &bull; Sem {mat.semester} &bull; Subject: {mat.subject}
                    </span>
                  </div>
                  <h3 className="font-extrabold text-slate-900 text-lg">
                    <Link href={`/materials/${mat.id}`} className="hover:text-indigo-600 transition">
                      {mat.title}
                    </Link>
                  </h3>
                  <p className="text-xs font-medium text-slate-500">
                    Uploaded by <strong className="text-slate-800">{mat.profiles.full_name}</strong> ({mat.uploader_college_id})
                  </p>
                </div>

                <div className="flex items-center space-x-3">
                  <Link
                    href={`/materials/${mat.id}`}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold px-4 py-2.5 rounded-xl transition flex items-center space-x-1.5"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Review File</span>
                  </Link>
                  <button
                    onClick={() => handleApprove(mat.id)}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-5 py-2.5 rounded-xl transition shadow-lg shadow-emerald-600/35 flex items-center space-x-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Approve</span>
                  </button>
                  <button
                    onClick={() => setRejectModalId(mat.id)}
                    className="bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-bold px-5 py-2.5 rounded-xl transition flex items-center space-x-1.5 border border-rose-200"
                  >
                    <XCircle className="w-4 h-4" />
                    <span>Reject</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-slate-200 p-16 text-center space-y-4 shadow-xl">
            <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto" />
            <h3 className="text-xl font-bold text-slate-900">All caught up!</h3>
            <p className="text-sm text-slate-500">No pending study materials in the moderation queue.</p>
          </div>
        )}
      </div>

      <div className="space-y-4 pt-6">
        <h2 className="text-xl font-extrabold text-slate-900">Community Material Reports ({reports.length})</h2>

        {reports.length > 0 ? (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl shadow-slate-200/50 divide-y divide-slate-100">
            {reports.map((rep) => (
              <div key={rep.id} className="p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                <div className="space-y-2">
                  <span className="bg-rose-50 text-rose-700 border border-rose-200 text-xs font-bold px-3 py-1 rounded-xl">
                    Reported Flagged Material
                  </span>
                  <h3 className="font-extrabold text-slate-900 text-lg">
                    {rep.study_materials.title}
                  </h3>
                  <p className="text-xs font-semibold text-rose-600">Reason: {rep.reason}</p>
                </div>

                <div className="flex items-center space-x-3">
                  <a
                    href={rep.study_materials.file_url}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold px-4 py-2.5 rounded-xl transition"
                  >
                    Inspect File
                  </a>
                  <button
                    onClick={() => handleResolveReport(rep.id)}
                    className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold px-5 py-2.5 rounded-xl transition shadow-lg shadow-indigo-600/30"
                  >
                    Resolve & Dismiss
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-500 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm font-medium">
            No active material reports.
          </p>
        )}
      </div>

      {rejectModalId && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-8 space-y-6 shadow-2xl border border-slate-200">
            <h3 className="text-xl font-black text-slate-900">Reject Material Upload</h3>
            <form onSubmit={handleRejectSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Rejection Reason
                </label>
                <textarea
                  required
                  rows={3}
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  className="w-full p-4 border border-slate-200 rounded-2xl text-sm focus:ring-2 focus:ring-indigo-500 bg-slate-50"
                  placeholder="Low quality, incorrect branch, duplicate, etc."
                />
              </div>
              <div className="flex justify-end space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setRejectModalId(null)}
                  className="px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-100 rounded-2xl transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-rose-600 hover:bg-rose-500 text-white px-6 py-3 rounded-2xl text-sm font-bold shadow-lg shadow-rose-600/30 transition"
                >
                  Confirm Rejection
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

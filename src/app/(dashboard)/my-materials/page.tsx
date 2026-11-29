'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { FileText, Trash2, Clock, CheckCircle2, XCircle, Sparkles } from 'lucide-react';

export default function MyMaterialsPage() {
  const [materials, setMaterials] = useState([
    {
      id: 'demo-3',
      title: 'Operating Systems - Lab Manual & C Programs',
      branch: 'CSE',
      semester: 5,
      subject: 'Operating Systems',
      material_type: 'Lab',
      status: 'approved',
      file_path: 'demo-path-3',
    },
    {
      id: 'demo-5',
      title: 'Artificial Intelligence - Neural Networks & PyTorch Primer',
      branch: 'AI',
      semester: 6,
      subject: 'Deep Learning',
      material_type: 'Notes',
      status: 'pending',
      file_path: 'demo-path-5',
    },
  ]);

  const handleDelete = (id: string) => {
    if (!confirm('Are you sure you want to delete this study material?')) return;
    setMaterials(materials.filter((m) => m.id !== id));
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-8 rounded-3xl border border-slate-200 shadow-2xl shadow-slate-200/50">
        <div>
          <span className="bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            Personal Portal
          </span>
          <h1 className="text-3xl font-black text-slate-900 mt-2">My Uploaded Materials</h1>
          <p className="text-sm text-slate-500 mt-1">Track approval statuses or manage your contributions.</p>
        </div>
        <Link
          href="/upload"
          className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-sm font-bold px-6 py-3.5 rounded-2xl transition shadow-xl shadow-indigo-600/30"
        >
          Upload New Material
        </Link>
      </div>

      {materials.length > 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl shadow-slate-200/50 divide-y divide-slate-100">
          {materials.map((mat) => (
            <div key={mat.id} className="p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
              <div className="space-y-2">
                <div className="flex items-center space-x-3">
                  <span className="bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-bold px-3 py-1 rounded-xl">
                    {mat.material_type}
                  </span>
                  {mat.status === 'approved' && (
                    <span className="inline-flex items-center space-x-1.5 text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-xl font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Approved & Live</span>
                    </span>
                  )}
                  {mat.status === 'pending' && (
                    <span className="inline-flex items-center space-x-1.5 text-xs text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1 rounded-xl font-bold">
                      <Clock className="w-3.5 h-3.5" />
                      <span>Pending Moderator Review</span>
                    </span>
                  )}
                </div>
                <h3 className="font-extrabold text-slate-900 text-lg">
                  <Link href={`/materials/${mat.id}`} className="hover:text-indigo-600 transition">
                    {mat.title}
                  </Link>
                </h3>
                <p className="text-xs font-semibold text-slate-400">
                  {mat.branch} &bull; Sem {mat.semester} &bull; Subject: {mat.subject}
                </p>
              </div>

              <div className="flex items-center space-x-3">
                <Link
                  href={`/materials/${mat.id}`}
                  className="bg-slate-100 hover:bg-indigo-600 hover:text-white text-slate-700 text-xs font-bold px-5 py-2.5 rounded-xl transition shadow-sm"
                >
                  View Details
                </Link>
                <button
                  onClick={() => handleDelete(mat.id)}
                  className="bg-rose-50 hover:bg-rose-100 text-rose-600 p-2.5 rounded-xl transition border border-rose-200"
                  title="Delete Upload"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-slate-200 p-16 text-center space-y-4 shadow-xl">
          <FileText className="w-16 h-16 text-slate-300 mx-auto" />
          <h3 className="text-xl font-bold text-slate-900">No uploads yet</h3>
          <p className="text-sm text-slate-500">Share your study materials with your college peers.</p>
        </div>
      )}
    </div>
  );
}

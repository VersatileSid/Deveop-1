import React from 'react';
import Link from 'next/link';
import { BookOpen, Upload, FileText, CheckCircle2, Clock } from 'lucide-react';

export default function DashboardPage() {
  const profile = {
    full_name: 'Alex Student (Demo)',
    college_id: '2024-CSE-001',
    college_email: 'alex@college.edu',
    branch: 'CSE',
    section: 'A',
    semester: 5,
    role: 'admin',
  };

  const recentMaterials = [
    {
      id: 'demo-1',
      title: 'Data Structures & Algorithms - Complete Unit 1-5 Notes',
      subject: 'Data Structures & Algorithms',
      branch: 'CSE',
      semester: 3,
      material_type: 'Notes',
      uploader_college_id: '2024-CSE-042',
      profiles: { full_name: 'Professor Sharma' },
      view_count: 142,
      download_count: 58,
    },
    {
      id: 'demo-2',
      title: 'Database Management Systems - Previous Year Mid-Sem PYQ',
      subject: 'Database Management Systems',
      branch: 'CSE',
      semester: 4,
      material_type: 'PYQ',
      uploader_college_id: '2024-CSE-019',
      profiles: { full_name: 'Rohan Verma' },
      view_count: 89,
      download_count: 34,
    },
    {
      id: 'demo-3',
      title: 'Operating Systems - Lab Manual & C Programs',
      subject: 'Operating Systems',
      branch: 'CSE',
      semester: 5,
      material_type: 'Lab',
      uploader_college_id: '2024-CSE-001',
      profiles: { full_name: 'Alex Student' },
      view_count: 215,
      download_count: 92,
    },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="bg-gradient-to-r from-indigo-900 via-violet-900 to-slate-900 text-white p-8 rounded-3xl shadow-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 border border-indigo-500/20">
        <div className="space-y-2">
          <span className="bg-indigo-500/30 text-indigo-200 border border-indigo-400/30 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            {profile.branch} &bull; Section {profile.section} &bull; Sem {profile.semester}
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Welcome back, {profile.full_name}!
          </h1>
          <p className="text-indigo-200 text-sm font-medium">
            College ID: <span className="font-mono text-white bg-white/10 px-2 py-0.5 rounded">{profile.college_id}</span>
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/upload"
            className="bg-white hover:bg-indigo-50 text-indigo-950 px-5 py-3 rounded-2xl font-semibold text-sm transition shadow-lg flex items-center space-x-2"
          >
            <Upload className="w-4 h-4 text-indigo-600" />
            <span>Upload Notes</span>
          </Link>
          <Link
            href="/materials"
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-3 rounded-2xl font-semibold text-sm transition shadow-lg shadow-indigo-600/30 flex items-center space-x-2"
          >
            <BookOpen className="w-4 h-4" />
            <span>Browse All</span>
          </Link>
          <Link
            href="/admin/approvals"
            className="bg-amber-500 hover:bg-amber-400 text-slate-950 px-5 py-3 rounded-2xl font-bold text-sm transition shadow-lg shadow-amber-500/20"
          >
            Admin Queue
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50 flex items-center justify-between group hover:border-indigo-300 transition">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Your Branch</p>
            <h3 className="text-3xl font-extrabold text-slate-900 mt-1">{profile.branch}</h3>
          </div>
          <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 border border-indigo-100 group-hover:scale-110 transition">
            <BookOpen className="w-7 h-7" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50 flex items-center justify-between group hover:border-emerald-300 transition">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Uploads</p>
            <h3 className="text-3xl font-extrabold text-slate-900 mt-1">3</h3>
          </div>
          <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 border border-emerald-100 group-hover:scale-110 transition">
            <FileText className="w-7 h-7" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50 flex items-center justify-between group hover:border-amber-300 transition">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Pending Review</p>
            <h3 className="text-3xl font-extrabold text-amber-600 mt-1">0</h3>
          </div>
          <div className="w-14 h-14 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-600 border border-amber-100 group-hover:scale-110 transition">
            <Clock className="w-7 h-7" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50 p-8 space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold text-slate-900">Recently Approved Study Materials</h2>
          <Link href="/materials" className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 hover:underline">
            View all &rarr;
          </Link>
        </div>

        <div className="divide-y divide-slate-100">
          {recentMaterials.map((mat) => (
            <div key={mat.id} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div className="space-y-1.5">
                <div className="flex items-center space-x-2">
                  <span className="bg-indigo-50 text-indigo-700 border border-indigo-200/60 text-xs font-bold px-2.5 py-0.5 rounded-md">
                    {mat.material_type}
                  </span>
                  <span className="text-xs font-medium text-slate-500">
                    {mat.branch} &bull; Sem {mat.semester} &bull; {mat.subject}
                  </span>
                </div>
                <h3 className="font-bold text-slate-900 text-base">
                  <Link href={`/materials/${mat.id}`} className="hover:text-indigo-600 transition">
                    {mat.title}
                  </Link>
                </h3>
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-xs font-medium text-slate-500">
                  By {mat.profiles.full_name} ({mat.uploader_college_id})
                </span>
                <Link
                  href={`/materials/${mat.id}`}
                  className="bg-slate-100 hover:bg-indigo-600 hover:text-white text-slate-700 text-xs font-semibold px-4 py-2 rounded-xl transition shadow-sm"
                >
                  Read &bull; Download
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

'use client';

import React, { useState } from 'react';
import { BRANCHES, SECTIONS, SEMESTERS, MATERIAL_TYPES } from '@/lib/constants/branches';
import Link from 'next/link';
import { Search, Eye, FileText, BookOpen } from 'lucide-react';

export default function MaterialsCatalogPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBranch, setSelectedBranch] = useState('ALL');
  const [selectedSection, setSelectedSection] = useState('ALL');
  const [selectedSemester, setSelectedSemester] = useState('ALL');
  const [selectedType, setSelectedType] = useState('ALL');

  const mockMaterials = [
    {
      id: 'demo-1',
      title: 'Data Structures & Algorithms - Complete Unit 1-5 Notes',
      subject: 'Data Structures & Algorithms',
      branch: 'CSE',
      semester: 3,
      material_type: 'Notes',
      description: 'Comprehensive notes covering arrays, linked lists, trees, graphs, sorting algorithms and hashing.',
      uploader_college_id: '2024-CSE-042',
      profiles: { full_name: 'Professor Sharma' },
    },
    {
      id: 'demo-2',
      title: 'Database Management Systems - Previous Year Mid-Sem PYQ',
      subject: 'Database Management Systems',
      branch: 'CSE',
      semester: 4,
      material_type: 'PYQ',
      description: 'Previous year question papers with solved answers for SQL queries, normalization, and transactions.',
      uploader_college_id: '2024-CSE-019',
      profiles: { full_name: 'Rohan Verma' },
    },
    {
      id: 'demo-3',
      title: 'Operating Systems - Lab Manual & C Programs',
      subject: 'Operating Systems',
      branch: 'CSE',
      semester: 5,
      material_type: 'Lab',
      description: 'Process scheduling algorithms (FCFS, SJF, Round Robin), semaphore synchronization and deadlock handling programs.',
      uploader_college_id: '2024-CSE-001',
      profiles: { full_name: 'Alex Student' },
    },
    {
      id: 'demo-4',
      title: 'Computer Networks - TCP/IP & OSI Model Lecture Slides',
      subject: 'Computer Networks',
      branch: 'CSE',
      semester: 5,
      material_type: 'Slides',
      description: 'Detailed presentation slides covering network layers, routing protocols, subnetting, and TCP congestion control.',
      uploader_college_id: '2024-CSE-088',
      profiles: { full_name: 'Dr. Anita Roy' },
    },
  ];

  const filteredMaterials = mockMaterials.filter((m) => {
    if (selectedBranch !== 'ALL' && m.branch !== selectedBranch) return false;
    if (selectedSemester !== 'ALL' && m.semester !== Number(selectedSemester)) return false;
    if (selectedType !== 'ALL' && m.material_type !== selectedType) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        m.title.toLowerCase().includes(q) ||
        m.subject.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-8 rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50">
        <div>
          <span className="bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            Catalog Explorer
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">Study Materials Catalog</h1>
          <p className="text-sm text-slate-500 mt-1">Browse and read branch-wise notes, PYQs, and assignments.</p>
        </div>
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search title, subject..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-2xl text-sm focus:ring-2 focus:ring-indigo-500 bg-slate-50/50"
          />
        </div>
      </div>

      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50 grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div>
          <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Branch</label>
          <select
            value={selectedBranch}
            onChange={(e) => setSelectedBranch(e.target.value)}
            className="w-full p-3 border border-slate-200 rounded-xl text-sm bg-slate-50 font-medium focus:ring-2 focus:ring-indigo-500"
          >
            <option value="ALL">All Branches</option>
            {BRANCHES.map((b) => (
              <option key={b.id} value={b.id}>{b.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Section</label>
          <select
            value={selectedSection}
            onChange={(e) => setSelectedSection(e.target.value)}
            className="w-full p-3 border border-slate-200 rounded-xl text-sm bg-slate-50 font-medium focus:ring-2 focus:ring-indigo-500"
          >
            <option value="ALL">All Sections</option>
            {SECTIONS.filter((s) => s !== 'ALL').map((s) => (
              <option key={s} value={s}>Section {s}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Semester</label>
          <select
            value={selectedSemester}
            onChange={(e) => setSelectedSemester(e.target.value)}
            className="w-full p-3 border border-slate-200 rounded-xl text-sm bg-slate-50 font-medium focus:ring-2 focus:ring-indigo-500"
          >
            <option value="ALL">All Semesters</option>
            {SEMESTERS.map((sem) => (
              <option key={sem} value={sem}>Semester {sem}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Type</label>
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="w-full p-3 border border-slate-200 rounded-xl text-sm bg-slate-50 font-medium focus:ring-2 focus:ring-indigo-500"
          >
            <option value="ALL">All Types</option>
            {MATERIAL_TYPES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>

      {filteredMaterials.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {filteredMaterials.map((mat) => (
            <div key={mat.id} className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50 p-8 flex flex-col justify-between space-y-6 hover:border-indigo-400 transition group">
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="bg-indigo-50 text-indigo-700 border border-indigo-200/60 text-xs font-bold px-3 py-1 rounded-lg">
                    {mat.material_type}
                  </span>
                  <span className="text-xs font-bold text-slate-400 font-mono bg-slate-100 px-2.5 py-1 rounded-lg">
                    {mat.branch} &bull; Sem {mat.semester}
                  </span>
                </div>
                <h3 className="font-extrabold text-slate-900 text-xl group-hover:text-indigo-600 transition">
                  <Link href={`/materials/${mat.id}`}>
                    {mat.title}
                  </Link>
                </h3>
                <p className="text-xs font-bold text-indigo-600 uppercase tracking-wider">Subject: {mat.subject}</p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {mat.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500">
                  By <strong className="text-slate-800">{mat.profiles.full_name}</strong> ({mat.uploader_college_id})
                </span>
                <Link
                  href={`/materials/${mat.id}`}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold px-5 py-2.5 rounded-xl transition shadow-lg shadow-indigo-600/30 flex items-center space-x-2"
                >
                  <Eye className="w-4 h-4" />
                  <span>Read / View</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-12 text-center space-y-3">
          <FileText className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-lg font-bold text-slate-900">No study materials found</h3>
          <p className="text-sm text-slate-500">Try adjusting your filters or search query.</p>
        </div>
      )}
    </div>
  );
}

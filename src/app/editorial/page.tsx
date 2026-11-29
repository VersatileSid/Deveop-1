'use client';

import React, { useState } from 'react';
import { Search, Moon, Sun, Plus, BookOpen, FileText, Download, Filter, X, ArrowUpRight } from 'lucide-react';

// Mock Data (6 realistic study materials)
const MOCK_MATERIALS = [
  {
    id: 1,
    title: 'Data Structures & Algorithms - Complete Unit 1-5 Lecture Notes',
    subject: 'Data Structures',
    branch: 'CSE',
    section: 'A',
    semester: 3,
    type: 'Notes',
    uploader: 'Dr. R. Sharma',
    downloads: 342,
    date: 'Oct 12, 2026'
  },
  {
    id: 2,
    title: 'Database Management Systems - Previous Year Mid-Sem Solved PYQs',
    subject: 'DBMS',
    branch: 'CSE',
    section: 'B',
    semester: 4,
    type: 'PYQs',
    uploader: 'Aman Verma (2024-CSE-19)',
    downloads: 512,
    date: 'Nov 02, 2026'
  },
  {
    id: 3,
    title: 'Operating Systems - Linux Kernel Lab Manual & C Programs',
    subject: 'Operating Systems',
    branch: 'IT',
    section: 'A',
    semester: 5,
    type: 'Lab',
    uploader: 'Prof. K. Sen',
    downloads: 189,
    date: 'Sep 28, 2026'
  },
  {
    id: 4,
    title: 'Computer Networks - TCP/IP & OSI Layer Architecture Slides',
    subject: 'Computer Networks',
    branch: 'ECE',
    section: 'C',
    semester: 5,
    type: 'Slides',
    uploader: 'Dr. Anita Roy',
    downloads: 275,
    date: 'Nov 15, 2026'
  },
  {
    id: 5,
    title: 'Artificial Intelligence - Neural Networks & PyTorch Primer Notes',
    subject: 'AI & ML',
    branch: 'CSE',
    section: 'A',
    semester: 6,
    type: 'Notes',
    uploader: 'Vikram Malhotra (2024-CSE-04)',
    downloads: 410,
    date: 'Nov 20, 2026'
  },
  {
    id: 6,
    title: 'Digital Signal Processing - Transform Analysis Assignment 2',
    subject: 'DSP',
    branch: 'ECE',
    section: 'B',
    semester: 4,
    type: 'Lab',
    uploader: 'Prof. M. Datta',
    downloads: 128,
    date: 'Nov 22, 2026'
  }
];

export default function EditorialPortalPage() {
  const [darkMode, setDarkMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBranch, setSelectedBranch] = useState('ALL');
  const [selectedSection, setSelectedSection] = useState('ALL');
  const [selectedSemester, setSelectedSemester] = useState('ALL');
  const [selectedType, setSelectedType] = useState('ALL');
  const [selectedSubject, setSelectedSubject] = useState('ALL');

  // Filter logic
  const filteredMaterials = MOCK_MATERIALS.filter((item) => {
    if (selectedBranch !== 'ALL' && item.branch !== selectedBranch) return false;
    if (selectedSection !== 'ALL' && item.section !== selectedSection) return false;
    if (selectedSemester !== 'ALL' && item.semester !== Number(selectedSemester)) return false;
    if (selectedType !== 'ALL' && item.type !== selectedType) return false;
    if (selectedSubject !== 'ALL' && item.subject !== selectedSubject) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        item.title.toLowerCase().includes(q) ||
        item.subject.toLowerCase().includes(q) ||
        item.uploader.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const clearFilters = () => {
    setSelectedBranch('ALL');
    setSelectedSection('ALL');
    setSelectedSemester('ALL');
    setSelectedType('ALL');
    setSelectedSubject('ALL');
    setSearchQuery('');
  };

  const badgeColor = (type: string) => {
    switch (type) {
      case 'Notes': return 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-800';
      case 'PYQs': return 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/40 dark:text-purple-300 dark:border-purple-800';
      case 'Lab': return 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800';
      case 'Slides': return 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800';
      default: return 'bg-slate-50 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300';
    }
  };

  return (
    <div className={darkMode ? 'dark bg-[#0F172A] text-slate-100 min-h-screen' : 'bg-[#F8F9FB] text-[#0F172A] min-h-screen'}>
      
      {/* 1. TOP NAVBAR */}
      <header className="sticky top-0 z-50 bg-white/90 dark:bg-[#1E293B]/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-[#2563EB] text-white flex items-center justify-center font-black text-lg shadow-md shadow-blue-500/20">
              CS
            </div>
            <div>
              <span className="font-extrabold text-lg sm:text-xl tracking-tight">Academic Editorial</span>
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">College Study Portal</p>
            </div>
          </div>

          <div className="flex-1 max-w-md hidden md:block relative">
            <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search notes, subjects, authors..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            />
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              title="Toggle Dark Mode"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
            </button>

            <button
              onClick={() => alert('Mock Upload modal clicked')}
              className="bg-[#2563EB] hover:bg-blue-700 text-white font-semibold text-sm px-4 py-2.5 rounded-xl shadow-md shadow-blue-600/20 transition flex items-center space-x-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Upload</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Mobile Search */}
        <div className="md:hidden relative">
          <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search notes, subjects, authors..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1E293B] text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
          />
        </div>

        {/* 2. FILTER BAR */}
        <section className="bg-white dark:bg-[#1E293B] p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-sm font-bold">
              <Filter className="w-4 h-4 text-[#2563EB]" />
              <span>Filter Study Materials</span>
            </div>
            {(selectedBranch !== 'ALL' || selectedSection !== 'ALL' || selectedSemester !== 'ALL' || selectedType !== 'ALL' || searchQuery) && (
              <button
                onClick={clearFilters}
                className="text-xs font-semibold text-rose-600 dark:text-rose-400 hover:underline flex items-center space-x-1"
              >
                <X className="w-3.5 h-3.5" />
                <span>Clear Filters</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-5 gap-3">
            
            {/* Branch */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">Branch</label>
              <select
                value={selectedBranch}
                onChange={(e) => setSelectedBranch(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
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
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">Section</label>
              <select
                value={selectedSection}
                onChange={(e) => setSelectedSection(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              >
                <option value="ALL">All Sections</option>
                <option value="A">Section A</option>
                <option value="B">Section B</option>
                <option value="C">Section C</option>
              </select>
            </div>

            {/* Semester */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">Semester</label>
              <select
                value={selectedSemester}
                onChange={(e) => setSelectedSemester(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              >
                <option value="ALL">All Semesters</option>
                {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                  <option key={sem} value={sem}>Sem {sem}</option>
                ))}
              </select>
            </div>

            {/* Subject */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">Subject</label>
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              >
                <option value="ALL">All Subjects</option>
                <option value="Data Structures">Data Structures</option>
                <option value="DBMS">DBMS</option>
                <option value="Operating Systems">Operating Systems</option>
                <option value="Computer Networks">Computer Networks</option>
                <option value="AI & ML">AI & ML</option>
              </select>
            </div>

            {/* Type */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">Material Type</label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              >
                <option value="ALL">All Types</option>
                <option value="Notes">Notes</option>
                <option value="PYQs">PYQs</option>
                <option value="Lab">Lab</option>
                <option value="Slides">Slides</option>
              </select>
            </div>

          </div>
        </section>

        {/* 3. RESPONSIVE GRID OF 6 STUDY-MATERIAL CARDS */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold tracking-tight">Available Materials ({filteredMaterials.length})</h2>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Showing verified academic repository items</span>
          </div>

          {filteredMaterials.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMaterials.map((item) => (
                <div
                  key={item.id}
                  className="bg-white dark:bg-[#1E293B] rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-4 group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-lg border ${badgeColor(item.type)}`}>
                        {item.type}
                      </span>
                      <span className="font-mono text-[11px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2.5 py-1 rounded-lg">
                        {item.branch} &bull; Sec {item.section} &bull; S{item.semester}
                      </span>
                    </div>

                    <h3 className="font-bold text-base leading-snug group-hover:text-[#2563EB] transition">
                      {item.title}
                    </h3>
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Subject: {item.subject}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                    <div className="text-slate-500 dark:text-slate-400">
                      By <span className="font-semibold text-slate-700 dark:text-slate-200">{item.uploader}</span>
                    </div>

                    <button
                      onClick={() => alert(`Opening reader for: ${item.title}`)}
                      className="bg-slate-100 dark:bg-slate-800 hover:bg-[#2563EB] hover:text-white dark:hover:bg-[#2563EB] text-slate-800 dark:text-slate-200 font-bold px-4 py-2 rounded-xl transition flex items-center space-x-1"
                    >
                      <span>Read</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white dark:bg-[#1E293B] rounded-2xl border border-slate-200 dark:border-slate-800 p-12 text-center space-y-3">
              <BookOpen className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto" />
              <h3 className="text-base font-bold">No materials found</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Try adjusting your filters or search criteria.</p>
            </div>
          )}
        </section>

      </main>
    </div>
  );
}

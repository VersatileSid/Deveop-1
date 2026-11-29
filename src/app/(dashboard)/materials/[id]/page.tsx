'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Download, Eye, Flag, User, FileText, Send, MessageSquare, ThumbsUp, Share2 } from 'lucide-react';

export default function MaterialDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = (params?.id as string) || 'demo-1';

  const [reportModal, setReportModal] = useState(false);
  const [reportReason, setReportReason] = useState('');
  const [reported, setReported] = useState(false);
  const [likes, setLikes] = useState(24);
  const [hasLiked, setHasLiked] = useState(false);
  const [comments, setComments] = useState([
    { id: 1, author: 'Rohan Verma', college_id: '2024-CSE-019', text: 'Extremely helpful unit 3 and 4 notes! Saved me before midsems.', date: '2 hours ago' },
    { id: 2, author: 'Dr. Anita Roy', college_id: 'FAC-CSE-02', text: 'Clear explanations on B-Trees and Graph traversals. Well structured.', date: '1 day ago' },
  ]);
  const [newComment, setNewComment] = useState('');

  const mockMaterialsMap: Record<string, any> = {
    'demo-1': {
      id: 'demo-1',
      title: 'Data Structures & Algorithms - Complete Unit 1-5 Notes',
      subject: 'Data Structures & Algorithms',
      branch: 'CSE',
      section: 'A',
      semester: 3,
      material_type: 'Notes',
      description: 'Comprehensive notes covering arrays, linked lists, trees, graphs, sorting algorithms and hashing with time complexity analysis.',
      uploader_college_id: '2024-CSE-042',
      profiles: { full_name: 'Professor Sharma' },
      file_url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
      file_type: 'pdf',
      view_count: 342,
      download_count: 158,
    },
    'demo-2': {
      id: 'demo-2',
      title: 'Database Management Systems - Previous Year Mid-Sem PYQ',
      subject: 'Database Management Systems',
      branch: 'CSE',
      section: 'B',
      semester: 4,
      material_type: 'PYQ',
      description: 'Previous year question papers with solved answers for SQL queries, normalization, and transactions.',
      uploader_college_id: '2024-CSE-019',
      profiles: { full_name: 'Rohan Verma' },
      file_url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
      file_type: 'pdf',
      view_count: 189,
      download_count: 94,
    },
    'demo-3': {
      id: 'demo-3',
      title: 'Operating Systems - Lab Manual & C Programs',
      subject: 'Operating Systems',
      branch: 'CSE',
      section: 'A',
      semester: 5,
      material_type: 'Lab',
      description: 'Process scheduling algorithms (FCFS, SJF, Round Robin), semaphore synchronization and deadlock handling programs.',
      uploader_college_id: '2024-CSE-001',
      profiles: { full_name: 'Alex Student' },
      file_url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
      file_type: 'pdf',
      view_count: 415,
      download_count: 192,
    },
  };

  const material = mockMaterialsMap[id] || mockMaterialsMap['demo-1'];

  const handleDownload = () => {
    window.open(material.file_url, '_blank');
  };

  const handleReport = (e: React.FormEvent) => {
    e.preventDefault();
    setReported(true);
    setReportModal(false);
  };

  const handleLike = () => {
    if (!hasLiked) {
      setLikes(likes + 1);
      setHasLiked(true);
    } else {
      setLikes(likes - 1);
      setHasLiked(false);
    }
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    const commentObj = {
      id: comments.length + 1,
      author: 'Alex Student',
      college_id: '2024-CSE-001',
      text: newComment,
      date: 'Just now',
    };
    setComments([commentObj, ...comments]);
    setNewComment('');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      <div className="flex items-center justify-between">
        <button
          onClick={() => router.back()}
          className="inline-flex items-center space-x-2 text-sm font-bold text-slate-600 hover:text-indigo-600 bg-white px-4 py-2 rounded-2xl border border-slate-200 shadow-sm transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Catalog</span>
        </button>

        <div className="flex items-center space-x-3">
          <button
            onClick={handleLike}
            className={`inline-flex items-center space-x-2 text-xs font-bold px-4 py-2 rounded-2xl border transition shadow-sm ${
              hasLiked
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-indigo-600/30'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <ThumbsUp className="w-3.5 h-3.5" />
            <span>{likes} Helpful</span>
          </button>

          <button
            onClick={() => setReportModal(true)}
            className="inline-flex items-center space-x-1.5 text-xs text-rose-600 hover:text-rose-700 font-bold bg-rose-50 px-4 py-2 rounded-2xl border border-rose-200 transition shadow-sm"
          >
            <Flag className="w-3.5 h-3.5" />
            <span>{reported ? 'Reported' : 'Report'}</span>
          </button>
        </div>
      </div>

      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-2xl shadow-slate-200/50 space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <span className="bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-extrabold px-3 py-1 rounded-xl">
                {material.material_type}
              </span>
              <span className="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-xl">
                {material.branch} &bull; Section {material.section} &bull; Sem {material.semester}
              </span>
            </div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">{material.title}</h1>
            <p className="text-sm font-bold text-indigo-600 uppercase tracking-wide">Subject: {material.subject}</p>
          </div>

          <button
            onClick={handleDownload}
            className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white px-6 py-3.5 rounded-2xl font-bold text-sm shadow-xl shadow-indigo-600/30 transition flex items-center space-x-2.5 flex-shrink-0"
          >
            <Download className="w-4 h-4" />
            <span>Download Document</span>
          </button>
        </div>

        <p className="text-slate-600 leading-relaxed text-base">{material.description}</p>

        <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between text-xs font-semibold text-slate-500 gap-4">
          <div className="flex items-center space-x-3 bg-slate-50 px-4 py-2.5 rounded-2xl border border-slate-200">
            <div className="w-7 h-7 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold text-xs">
              {material.profiles.full_name[0]}
            </div>
            <span>Uploaded by <strong className="text-slate-900">{material.profiles.full_name}</strong> ({material.uploader_college_id})</span>
          </div>
          <div className="flex items-center space-x-6">
            <span className="flex items-center space-x-1.5"><Eye className="w-4 h-4 text-slate-400" /><span>{material.view_count} views</span></span>
            <span className="flex items-center space-x-1.5"><Download className="w-4 h-4 text-slate-400" /><span>{material.download_count} downloads</span></span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl shadow-slate-200/50 overflow-hidden p-6 space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="font-extrabold text-slate-900 text-lg">In-Browser Document Reader & Preview</h2>
          <span className="text-xs bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold px-3 py-1 rounded-xl">PDF Ready</span>
        </div>
        <div className="w-full h-[750px] border border-slate-200 rounded-2xl overflow-hidden bg-slate-100 shadow-inner">
          <iframe
            src={`${material.file_url}#toolbar=1`}
            className="w-full h-full"
            title={material.title}
          />
        </div>
      </div>

      {/* Discussion / Comments Section */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl shadow-slate-200/50 p-8 space-y-6">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-2xl bg-indigo-50 text-indigo-600">
            <MessageSquare className="w-5 h-5" />
          </div>
          <h2 className="text-xl font-extrabold text-slate-900">Student Discussion & Doubt Q&A ({comments.length})</h2>
        </div>

        <form onSubmit={handleAddComment} className="flex gap-3">
          <input
            type="text"
            required
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Ask a doubt or share feedback about this note..."
            className="flex-1 px-4 py-3 border border-slate-200 rounded-2xl text-sm focus:ring-2 focus:ring-indigo-500 bg-slate-50"
          />
          <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-2xl font-bold text-sm shadow-lg shadow-indigo-600/30 transition flex items-center space-x-2"
          >
            <Send className="w-4 h-4" />
            <span>Post</span>
          </button>
        </form>

        <div className="divide-y divide-slate-100 space-y-4 pt-2">
          {comments.map((c) => (
            <div key={c.id} className="pt-4 first:pt-0 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white font-bold text-xs flex items-center justify-center shadow">
                    {c.author[0]}
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900 text-sm">{c.author}</h5>
                    <p className="text-[10px] text-slate-400 font-mono">{c.college_id}</p>
                  </div>
                </div>
                <span className="text-xs text-slate-400 font-medium">{c.date}</span>
              </div>
              <p className="text-slate-700 text-sm pl-10 leading-relaxed">{c.text}</p>
            </div>
          ))}
        </div>
      </div>

      {reportModal && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-8 space-y-6 shadow-2xl border border-slate-200">
            <h3 className="text-xl font-black text-slate-900">Report Problematic Material</h3>
            <form onSubmit={handleReport} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Reason for reporting
                </label>
                <textarea
                  required
                  rows={3}
                  value={reportReason}
                  onChange={(e) => setReportReason(e.target.value)}
                  className="w-full p-4 border border-slate-200 rounded-2xl text-sm focus:ring-2 focus:ring-indigo-500 bg-slate-50"
                  placeholder="Incorrect content, copyright issue, spam, etc."
                />
              </div>
              <div className="flex justify-end space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setReportModal(false)}
                  className="px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-100 rounded-2xl transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-rose-600 hover:bg-rose-500 text-white px-6 py-3 rounded-2xl text-sm font-bold shadow-lg shadow-rose-600/30 transition"
                >
                  Submit Report
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

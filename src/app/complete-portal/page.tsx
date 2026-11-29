'use client';

import React, { useState, useMemo } from 'react';
import { INITIAL_STUDY_MATERIALS, StudyMaterial } from '@/data/mockMaterials';
import { CollegeIdEntryView } from '@/components/portal/CollegeIdEntryView';
import { Navbar } from '@/components/portal/Navbar';
import { FilterBar } from '@/components/portal/FilterBar';
import { StudyMaterialGrid } from '@/components/portal/StudyMaterialGrid';
import { ReaderModal } from '@/components/portal/ReaderModal';
import { UploadModal } from '@/components/portal/UploadModal';

export default function CompleteStudyPortalPage() {
  const [viewState, setViewState] = useState<'id-entry' | 'portal'>('portal');
  const [studentInfo, setStudentInfo] = useState({
    collegeId: '2024-CSE-001',
    fullName: 'Alex Student',
    branch: 'CSE',
    section: 'A',
    semester: 5,
  });

  const [darkMode, setDarkMode] = useState(false);
  const [materials, setMaterials] = useState<StudyMaterial[]>(INITIAL_STUDY_MATERIALS);

  // Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBranch, setSelectedBranch] = useState('ALL');
  const [selectedSection, setSelectedSection] = useState('ALL');
  const [selectedSemester, setSelectedSemester] = useState('ALL');
  const [selectedSubject, setSelectedSubject] = useState('ALL');
  const [selectedMaterialType, setSelectedMaterialType] = useState('ALL');

  // Modals state
  const [selectedMaterialForReader, setSelectedMaterialForReader] = useState<StudyMaterial | null>(null);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  // Available subjects derived from materials
  const availableSubjects = useMemo(() => {
    const subs = new Set(materials.map((m) => m.subject));
    return Array.from(subs);
  }, [materials]);

  // Filtered materials
  const filteredMaterials = useMemo(() => {
    return materials.filter((item) => {
      if (selectedBranch !== 'ALL' && item.branch !== selectedBranch) return false;
      if (selectedSection !== 'ALL' && item.section !== selectedSection) return false;
      if (selectedSemester !== 'ALL' && item.semester !== Number(selectedSemester)) return false;
      if (selectedSubject !== 'ALL' && item.subject !== selectedSubject) return false;
      if (selectedMaterialType !== 'ALL' && item.type !== selectedMaterialType) return false;

      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const matchesTitle = item.title.toLowerCase().includes(q);
        const matchesSubject = item.subject.toLowerCase().includes(q);
        const matchesUploader = item.uploaderName.toLowerCase().includes(q);
        const matchesTopic = item.topicTags.some((t) => t.toLowerCase().includes(q));
        if (!matchesTitle && !matchesSubject && !matchesUploader && !matchesTopic) return false;
      }

      return true;
    });
  }, [materials, selectedBranch, selectedSection, selectedSemester, selectedSubject, selectedMaterialType, searchQuery]);

  const clearAllFilters = () => {
    setSelectedBranch('ALL');
    setSelectedSection('ALL');
    setSelectedSemester('ALL');
    setSelectedSubject('ALL');
    setSelectedMaterialType('ALL');
    setSearchQuery('');
  };

  const handleAddMaterial = (newItem: StudyMaterial) => {
    setMaterials([newItem, ...materials]);
  };

  if (viewState === 'id-entry') {
    return (
      <CollegeIdEntryView
        onEnterPortal={(info) => {
          setStudentInfo(info);
          setViewState('portal');
        }}
        onPreviewDashboard={() => {
          setViewState('portal');
        }}
      />
    );
  }

  return (
    <div className={darkMode ? 'dark bg-[#0F172A] text-slate-100 min-h-screen transition-colors' : 'bg-[#F8F9FB] text-[#0F172A] min-h-screen transition-colors'}>
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenUpload={() => setIsUploadModalOpen(true)}
        onReturnToIdEntry={() => setViewState('id-entry')}
        studentInfo={studentInfo}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <FilterBar
          branch={selectedBranch}
          setBranch={setSelectedBranch}
          section={selectedSection}
          setSection={setSelectedSection}
          semester={selectedSemester}
          setSemester={setSelectedSemester}
          subject={selectedSubject}
          setSubject={setSelectedSubject}
          materialType={selectedMaterialType}
          setMaterialType={setSelectedMaterialType}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          availableSubjects={availableSubjects}
          clearAllFilters={clearAllFilters}
        />

        <StudyMaterialGrid
          materials={filteredMaterials}
          onSelectMaterial={(item) => setSelectedMaterialForReader(item)}
          onResetFilters={clearAllFilters}
        />
      </main>

      {/* Reader Modal / Drawer */}
      <ReaderModal
        material={selectedMaterialForReader}
        onClose={() => setSelectedMaterialForReader(null)}
      />

      {/* Upload Material Modal */}
      <UploadModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        onAddMaterial={handleAddMaterial}
        studentInfo={studentInfo}
        availableSubjects={availableSubjects}
      />
    </div>
  );
}

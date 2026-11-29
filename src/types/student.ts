export interface StudentProfile {
  id: string;
  college_id: string;
  full_name: string;
  college_email: string;
  branch: string;
  section: string;
  semester: number;
  role: 'student' | 'moderator' | 'admin';
  status: 'active' | 'suspended' | 'flagged';
  created_at: string;
}

export interface StudyMaterial {
  id: string;
  title: string;
  description?: string;
  branch: string;
  section: string;
  semester: number;
  subject: string;
  material_type: 'Notes' | 'PYQ' | 'Lab' | 'Assignment' | 'Slides';
  file_url: string;
  file_path: string;
  file_size: number;
  file_type: string;
  uploader_id: string;
  uploader_college_id: string;
  status: 'pending' | 'approved' | 'rejected';
  rejection_reason?: string;
  view_count: number;
  download_count: number;
  created_at: string;
  profiles?: {
    full_name: string;
    college_id: string;
  };
}

export interface MaterialReport {
  id: string;
  material_id: string;
  reporter_id: string;
  reason: string;
  status: 'open' | 'resolved' | 'dismissed';
  created_at: string;
  study_materials?: StudyMaterial;
  profiles?: {
    full_name: string;
    college_id: string;
  };
}

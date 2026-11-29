export const BRANCHES = [
  { id: 'CSE', name: 'Computer Science & Engineering' },
  { id: 'ECE', name: 'Electronics & Communication Engg' },
  { id: 'ME', name: 'Mechanical Engineering' },
  { id: 'CE', name: 'Civil Engineering' },
  { id: 'EE', name: 'Electrical Engineering' },
  { id: 'IT', name: 'Information Technology' },
  { id: 'AI', name: 'Artificial Intelligence & Data Science' },
];

export const SECTIONS = ['A', 'B', 'C', 'D', 'ALL'];

export const SEMESTERS = [1, 2, 3, 4, 5, 6, 7, 8];

export const MATERIAL_TYPES = [
  'Notes',
  'PYQ',
  'Lab',
  'Assignment',
  'Slides',
] as const;

export const SUBJECTS_BY_BRANCH: Record<string, string[]> = {
  CSE: [
    'Data Structures & Algorithms',
    'Object Oriented Programming',
    'Database Management Systems',
    'Operating Systems',
    'Computer Networks',
    'Software Engineering',
    'Web Technologies',
    'Artificial Intelligence',
  ],
  ECE: [
    'Digital Electronics',
    'Analog Circuits',
    'Signals and Systems',
    'Microprocessors',
    'Communication Engineering',
    'VLSI Design',
  ],
  ME: [
    'Engineering Mechanics',
    'Thermodynamics',
    'Fluid Mechanics',
    'Machine Design',
    'Manufacturing Technology',
  ],
  CE: [
    'Structural Analysis',
    'Geotechnical Engineering',
    'Fluid Mechanics',
    'Transportation Engineering',
    'Environmental Engineering',
  ],
  IT: [
    'Web Development',
    'Computer Networks',
    'Information Security',
    'Data Warehousing',
    'Cloud Computing',
  ],
  AI: [
    'Machine Learning',
    'Deep Learning',
    'Natural Language Processing',
    'Computer Vision',
    'Python for AI',
  ],
  EE: [
    'Circuit Theory',
    'Electrical Machines',
    'Power Systems',
    'Control Systems',
    'Power Electronics',
  ],
};

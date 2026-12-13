import type { PersonalData, SkillQuestState } from '../types';

export const companies = [
  { name: 'TechNova Company', category: 'Teknologi', description: 'Membangun solusi digital yang membantu bisnis bergerak lebih cerdas.', logo: 'TN', accent: 'violet', tags: ['Software', 'Machine Learning'], openings: 4 },
  { name: 'Flora Creative', category: 'Kreatif', description: 'Studio kreatif yang menghubungkan ide, desain, dan pengalaman.', logo: 'FC', accent: 'pink', tags: ['UI/UX', 'Brand Design'], openings: 2 },
  { name: 'Artha Finance', category: 'Keuangan', description: 'Menghadirkan layanan finansial yang mudah diakses dan transparan.', logo: 'AF', accent: 'blue', tags: ['Finance', 'Data'], openings: 3 },
  { name: 'Boile Corporation', category: 'Manufaktur', description: 'Mengembangkan proses operasional dan produk industri berkelanjutan.', logo: 'BC', accent: 'orange', tags: ['Operations', 'Supply Chain'], openings: 2 },
];

export const simulations = [
  { title: 'Analisa Laporan', company: 'TechNova Company', duration: '1–7 hari', deadline: '21 November 2026', category: 'Analisis Data', status: 'Tersedia', description: 'Analisa beberapa laporan dummy untuk menemukan pola, mengidentifikasi masalah, dan menyusun rekomendasi yang jelas.' },
  { title: 'Penyelesaian Masalah', company: 'TechNova Company', duration: '3–5 hari', deadline: '30 November 2026', category: 'Problem Solving', status: 'Segera hadir', description: 'Latih kemampuan memecahkan masalah melalui studi kasus operasional.' },
  { title: 'Penyusunan Laporan', company: 'Artha Finance', duration: '2–4 hari', deadline: '5 Desember 2026', category: 'Komunikasi', status: 'Segera hadir', description: 'Susun laporan terstruktur berdasarkan data dan temuan yang tersedia.' },
];

const emptyPersonalData: PersonalData = {
  fullName: 'Ryan Nia', birthPlace: '', birthDate: '', nik: '', address: '', phone: '+62 811 1111 1111', education: '', email: 'ryannia00@gmail.com',
};

export const initialState: SkillQuestState = {
  user: { fullName: 'Ryan Nia', email: 'ryannia00@gmail.com', phone: '+62 811 1111 1111', role: 'Candidate' },
  isLoggedIn: false,
  simulationRegistered: false,
  completedTasks: [],
  assignmentFile: null,
  writtenAnswer: '',
  assignmentSubmitted: false,
  personalData: emptyPersonalData,
  documents: { ktp: null, cv: null, transcript: null, photo: null },
  administrationSubmitted: false,
  verificationStatus: 'not_submitted',
};

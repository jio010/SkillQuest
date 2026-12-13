export interface ScreenDefinition {
  id: number;
  title: string;
  section: string;
  path: string;
  short: string;
}

export const screens: ScreenDefinition[] = [
  { id: 1, title: 'Splash Screen', section: 'Akses Awal', path: '/journey/01-splash', short: 'Intro SkillQuest' },
  { id: 2, title: 'Daftar Akun', section: 'Akses Awal', path: '/journey/02-register', short: 'Registrasi pengguna' },
  { id: 3, title: 'Beranda', section: 'Eksplorasi', path: '/dashboard', short: 'Dashboard utama' },
  { id: 4, title: 'Kategori Karier', section: 'Eksplorasi', path: '/categories', short: 'Pilihan bidang kerja' },
  { id: 5, title: 'Detail Perusahaan', section: 'Eksplorasi', path: '/companies/technova', short: 'Profil TechNova' },
  { id: 6, title: 'Detail Simulasi', section: 'Simulasi Kerja', path: '/simulations/analisa-laporan', short: 'Analisa Laporan' },
  { id: 7, title: 'Instruksi Simulasi', section: 'Simulasi Kerja', path: '/simulations/analisa-laporan/instructions', short: 'Brief dan deliverable' },
  { id: 8, title: 'Daftar Simulasi', section: 'Simulasi Kerja', path: '/simulations', short: 'Simulasi tersedia' },
  { id: 9, title: 'Tugas Analisis', section: 'Simulasi Kerja', path: '/simulations/analisa-laporan/tasks', short: 'Checklist tugas' },
  { id: 10, title: 'Unggah Tugas', section: 'Simulasi Kerja', path: '/simulations/analisa-laporan/upload', short: 'File hasil analisis' },
  { id: 11, title: 'Jawaban Tertulis', section: 'Simulasi Kerja', path: '/simulations/analisa-laporan/answer', short: 'Penjelasan solusi' },
  { id: 12, title: 'Konfirmasi Pengumpulan', section: 'Simulasi Kerja', path: '/simulations/analisa-laporan/submitted', short: 'Tugas terkirim' },
  { id: 13, title: 'Status Simulasi', section: 'Hasil & Magang', path: '/simulations/status', short: 'Menunggu penilaian' },
  { id: 14, title: 'Beranda Setelah Pengumpulan', section: 'Hasil & Magang', path: '/dashboard/after-submission', short: 'Progress terbaru' },
  { id: 15, title: 'Hasil Simulasi', section: 'Hasil & Magang', path: '/simulations/result', short: 'Evaluasi simulasi' },
  { id: 16, title: 'Lolos ke Tahap Interview', section: 'Hasil & Magang', path: '/internship/accepted', short: 'Informasi kelulusan' },
  { id: 17, title: 'Progress Magang', section: 'Hasil & Magang', path: '/internship/progress', short: 'Tahapan magang' },
  { id: 18, title: 'Selamat Menjalankan Magang', section: 'Hasil & Magang', path: '/internship/welcome', short: 'Persiapan magang' },
  { id: 19, title: 'Status Magang', section: 'Hasil & Magang', path: '/internship/status', short: 'Status proses magang' },
  { id: 20, title: 'Dashboard Magang', section: 'Hasil & Magang', path: '/internship', short: 'Durasi dan aktivitas' },
  { id: 21, title: 'Panduan Persiapan', section: 'Administrasi', path: '/preparation', short: 'Panduan dokumen' },
  { id: 22, title: 'Progress Data Diri', section: 'Administrasi', path: '/personal-data/progress', short: 'Kelengkapan profil' },
  { id: 23, title: 'Form Data Diri', section: 'Administrasi', path: '/personal-data', short: 'Informasi personal' },
  { id: 24, title: 'Unggah Dokumen', section: 'Administrasi', path: '/personal-data/documents', short: 'Berkas persyaratan' },
  { id: 25, title: 'Review Administrasi', section: 'Administrasi', path: '/personal-data/review', short: 'Periksa dan kirim' },
  { id: 26, title: 'Menunggu Verifikasi', section: 'Verifikasi', path: '/verification/waiting', short: 'Data sedang diperiksa' },
  { id: 27, title: 'Status Verifikasi', section: 'Verifikasi', path: '/verification/status', short: 'Hasil pemeriksaan' },
  { id: 28, title: 'Hasil Akhir', section: 'Verifikasi', path: '/recruitment/result', short: 'Keputusan rekrutmen' },
  { id: 29, title: 'Diterima Bekerja', section: 'Verifikasi', path: '/recruitment/accepted', short: 'Selamat bergabung' },
  { id: 30, title: 'Profil Saya', section: 'Akun', path: '/profile', short: 'Pengaturan akun' },
];

export const sectionOrder = ['Akses Awal', 'Eksplorasi', 'Simulasi Kerja', 'Hasil & Magang', 'Administrasi', 'Verifikasi', 'Akun'];

import type { ExperienceItem } from '../types'

export const experiences: ExperienceItem[] = [
  {
    id: 'its-assistant-lecturer',
    company: 'Institut Teknologi Sepuluh Nopember',
    role: { en: 'Assistant Lecturer, Data Mining and Computational Intelligence', id: 'Asisten Dosen, Data Mining dan Kecerdasan Komputasional' },
    period: { en: 'Sep 2026 to present', id: 'Sep 2026 sampai sekarang' },
    location: 'Surabaya, Indonesia',
    current: true,
    bullets: [
      {
        en: 'Assist in teaching the Data Mining and Computational Intelligence courses.',
        id: 'Membantu pengajaran mata kuliah Data Mining dan Kecerdasan Komputasional.',
      },
    ],
  },
  {
    id: 'laboratorium-komputasi-cerdas-dan-visi',
    company: 'Laboratorium Komputasi Cerdas dan Visi',
    role: { en: 'Laboratory Administrator', id: 'Administrator Laboratorium' },
    period: { en: 'Jun 2026 to present', id: 'Jun 2026 sampai sekarang' },
    location: 'Surabaya, Indonesia',
    current: true,
    bullets: [
      {
        en: 'Developed a two-day, hands-on AI workshop for high school students using Teachable Machine and Netlify.',
        id: 'Menyusun lokakarya AI dua hari untuk siswa SMA dengan praktik langsung memakai Teachable Machine dan Netlify.',
      },
    ],
  },
  {
    id: 'mengasihi',
    company: 'MengAsihi',
    role: { en: 'Freelance AI Engineer', id: 'AI Engineer Lepas' },
    period: { en: 'May 2026 to present', id: 'Mei 2026 sampai sekarang' },
    location: 'Surabaya, Indonesia',
    current: true,
    bullets: [
      {
        en: 'Architecting the retrieval-augmented generation (RAG) pipeline for a breastfeeding guidance chatbot, selecting the language model, vector database, and retrieval strategy.',
        id: 'Merancang arsitektur pipeline retrieval-augmented generation (RAG) untuk chatbot panduan menyusui, termasuk pemilihan model bahasa, basis data vektor, dan strategi pencarian rujukan.',
      },
      {
        en: 'Defining a microservice backend with a REST API and a native Android client, with latency targets and guardrails that block answers without source support.',
        id: 'Menyusun backend microservice dengan REST API dan aplikasi Android native, lengkap dengan target latensi dan pengaman yang menolak jawaban tanpa rujukan.',
      },
    ],
  },
  {
    id: 'avalon',
    company: 'Avalon AI Corporation',
    role: { en: 'AI Research Assistant', id: 'Asisten Peneliti AI' },
    period: { en: 'Apr 2026 to present', id: 'Apr 2026 sampai sekarang' },
    location: 'Surabaya, Indonesia',
    current: true,
    bullets: [
      {
        en: 'Researching image classification with spiking neural networks, using Izhikevich neuron dynamics, under a confidentiality agreement.',
        id: 'Meneliti klasifikasi citra dengan spiking neural network berbasis dinamika neuron Izhikevich, di bawah perjanjian kerahasiaan.',
      },
      {
        en: 'Built the spiking neural network training pipeline in plain PyTorch, without an SNN framework, including custom layers, surrogate gradients, and temporal encoders.',
        id: 'Membangun alur pelatihan spiking neural network langsung di PyTorch tanpa framework SNN, termasuk layer, surrogate gradient, dan encoder waktu buatan sendiri.',
      },
    ],
  },
  {
    id: 'schematics',
    company: 'Schematics ITS',
    role: { en: 'Expert Staff, Data Science Subdivision', id: 'Staf Ahli, Subdivisi Data Science' },
    period: { en: 'Feb 2026 to present', id: 'Feb 2026 sampai sekarang' },
    location: 'Surabaya, Indonesia',
    current: true,
    bullets: [
      {
        en: 'Helped set the technical rules for the new data science competition division.',
        id: 'Ikut menyusun aturan teknis untuk divisi kompetisi data science yang baru dibentuk.',
      },
      {
        en: 'Checked competition datasets for quality and suitability before use.',
        id: 'Memeriksa mutu dan kelayakan data sebelum dipakai dalam lomba.',
      },
    ],
  },
  {
    id: 'innovillage',
    company: 'Innovillage',
    role: { en: 'AI Engineer', id: 'AI Engineer' },
    period: { en: 'Jan to Apr 2026', id: 'Jan sampai Apr 2026' },
    location: 'Sidoarjo, Indonesia',
    bullets: [
      {
        en: 'Built a CNN with a CBAM attention module to classify tilapia health and detect disease.',
        id: 'Membuat model CNN dengan modul perhatian CBAM untuk mengelompokkan kondisi kesehatan ikan nila dan mendeteksi penyakit.',
      },
      {
        en: 'The model was part of a funded digital village project for tilapia farming.',
        id: 'Model ini bagian dari proyek desa digital untuk budidaya ikan nila yang lolos pendanaan.',
      },
    ],
  },
  {
    id: 'pskatd',
    company: 'Pusat Studi Kecerdasan Artifisial dan Teknologi Digital',
    role: { en: 'AI Research Intern', id: 'Magang Penelitian AI' },
    period: { en: 'Jan to Feb 2026', id: 'Jan sampai Feb 2026' },
    location: 'Surabaya, Indonesia',
    bullets: [
      {
        en: 'Built an EEG classification pipeline using 1,809 recordings from 6 participants with ALS and 150 controls across 9 tasks.',
        id: 'Membuat alur klasifikasi EEG dari 1.809 rekaman milik 6 peserta dengan ALS dan 150 peserta kontrol, mencakup 9 tugas.',
      },
      {
        en: 'Segmented the recordings and measured mean absolute value, variance, and standard deviation across five EEG frequency bands.',
        id: 'Membagi rekaman menjadi segmen, lalu menghitung rata-rata nilai absolut, varians, dan simpangan baku pada lima pita frekuensi EEG.',
      },
    ],
  },
  {
    id: 'rextra',
    company: 'REXTRA',
    role: { en: 'Backend AI Engineer', id: 'Backend AI Engineer' },
    period: { en: 'Aug 2025 to Feb 2026', id: 'Agu 2025 sampai Feb 2026' },
    location: 'Surabaya, Indonesia',
    bullets: [
      {
        en: 'Maintained the REST API connection between the backend and external language model providers.',
        id: 'Merawat integrasi REST API antara backend dan penyedia model bahasa.',
      },
      {
        en: 'Monitored API response handling, errors, and request latency for LLM inference.',
        id: 'Memantau respons, kesalahan, dan waktu tunggu permintaan ke model.',
      },
    ],
  },
  {
    id: 'its-challenge',
    company: 'ITS Challenge',
    role: { en: 'Staff, Data Center', id: 'Staf, Data Center' },
    period: { en: 'Jun to Sep 2025', id: 'Jun sampai Sep 2025' },
    location: 'Surabaya, Indonesia',
    bullets: [
      {
        en: 'Collected and checked participant records for university events. Organized them in spreadsheets for quick lookup.',
        id: 'Mengumpulkan dan memeriksa data peserta acara kampus, lalu menatanya di lembar kerja agar mudah dicari.',
      },
    ],
  },
  {
    id: 'inclenation',
    company: 'INCLENATION',
    role: { en: 'Staff, Data Management', id: 'Staf, Manajemen Data' },
    period: { en: 'Jun to Aug 2025', id: 'Jun sampai Agu 2025' },
    location: 'Surabaya, Indonesia',
    bullets: [
      {
        en: 'Managed event registration data and checked participant records before organizing them in spreadsheets.',
        id: 'Mengelola data pendaftaran acara dan memeriksa catatan peserta sebelum menatanya di lembar kerja.',
      },
    ],
  },
]

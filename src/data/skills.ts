import type { SkillCategory } from '../types'

export const skillCategories: SkillCategory[] = [
  {
    name: { en: 'Languages', id: 'Bahasa Pemrograman' },
    skills: ['Python', 'SQL', 'C++'],
    color: '#0A0A0A',
  },
  {
    name: { en: 'Frameworks & Libraries', id: 'Framework dan Pustaka' },
    skills: ['PyTorch', 'TensorFlow', 'scikit-learn', 'pandas', 'OpenCV', 'Hugging Face Transformers', 'LangChain', 'FastAPI'],
    color: '#262626',
  },
  {
    name: { en: 'AI/ML Methods & Domains', id: 'Metode dan Bidang AI/ML' },
    skills: ['Computer Vision', 'NLP', 'RAG', 'Stable Diffusion', 'LoRA', 'LSTM', 'SNN', 'EEG Analysis'],
    color: '#525252',
  },
  {
    name: { en: 'Tools & APIs', id: 'Alat dan API' },
    skills: ['Git', 'VS Code', 'Google Colab', 'Kaggle', 'REST APIs'],
    color: '#A3A3A3',
  },
]

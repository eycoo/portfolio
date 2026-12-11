import type { SkillCategory } from '../types'

export const skillCategories: SkillCategory[] = [
  {
    name: { en: 'Programming Languages', id: 'Bahasa Pemrograman' },
    skills: ['Python', 'SQL', 'C++'],
    color: '#619bff',
  },
  {
    name: { en: 'Frameworks & Libraries', id: 'Framework dan Pustaka' },
    skills: ['PyTorch', 'TensorFlow', 'scikit-learn', 'XGBoost', 'pandas', 'OpenCV', 'YOLOv8', 'Hugging Face Transformers', 'LangChain', 'FastAPI'],
    color: '#4fd29b',
  },
  {
    name: { en: 'AI/ML Methods & Domains', id: 'Metode dan Bidang AI/ML' },
    skills: ['Computer Vision', 'NLP', 'RAG', 'Stable Diffusion', 'LoRA', 'LSTM', 'SNN', 'EEG Analysis'],
    color: '#b48cff',
  },
  {
    name: { en: 'Tools', id: 'Perangkat' },
    skills: ['Git', 'REST APIs'],
    color: '#ffbf52',
  },
]

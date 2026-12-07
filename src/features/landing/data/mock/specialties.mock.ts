import type { SpecialtyIconKey } from '../../types'

export interface SpecialtyMock {
  slug: string
  name: string
  description: string
  icon: SpecialtyIconKey
  keywords: string[]
}

/** MOCK DATA: replace with the production specialties endpoint. */
export const specialtiesMock: SpecialtyMock[] = [
  {
    slug: 'cardiology',
    name: 'Cardiology',
    description: 'Heart health, blood pressure and chest pain.',
    icon: 'heart-pulse',
    keywords: ['heart', 'chest pain', 'blood pressure', 'bp', 'palpitations', 'cholesterol'],
  },
  {
    slug: 'dental-care',
    name: 'Dental Care',
    description: 'Check-ups, cavities, gums and braces.',
    icon: 'smile',
    keywords: ['tooth', 'teeth', 'gum', 'cavity', 'braces', 'toothache'],
  },
  {
    slug: 'pulmonology',
    name: 'Pulmonology',
    description: 'Breathing, asthma and chronic cough.',
    icon: 'wind',
    keywords: ['lungs', 'asthma', 'cough', 'breathing', 'breathless'],
  },
  {
    slug: 'neurology',
    name: 'Neurology',
    description: 'Headaches, migraines and nerve conditions.',
    icon: 'brain',
    keywords: ['headache', 'migraine', 'seizure', 'brain', 'numbness', 'dizziness'],
  },
  {
    slug: 'orthopedics',
    name: 'Orthopedics',
    description: 'Bones, joints, sports injuries and back pain.',
    icon: 'bone',
    keywords: ['bone', 'joint', 'knee', 'back pain', 'fracture', 'spine'],
  },
  {
    slug: 'pediatrics',
    name: 'Pediatrics',
    description: 'Child health, vaccines and growth.',
    icon: 'baby',
    keywords: ['child', 'baby', 'vaccine', 'fever', 'infant'],
  },
  {
    slug: 'ophthalmology',
    name: 'Ophthalmology',
    description: 'Eye exams, vision and eye infections.',
    icon: 'eye',
    keywords: ['eye', 'vision', 'glasses', 'blurry', 'cataract'],
  },
  {
    slug: 'ent',
    name: 'ENT',
    description: 'Ear, nose and throat care.',
    icon: 'ear',
    keywords: ['ear', 'nose', 'throat', 'sinus', 'tonsil', 'hearing'],
  },
  {
    slug: 'dermatology',
    name: 'Dermatology',
    description: 'Skin, hair and nail concerns.',
    icon: 'droplets',
    keywords: ['skin', 'rash', 'acne', 'hair', 'allergy', 'eczema'],
  },
  {
    slug: 'gynecology',
    name: 'Gynecology',
    description: "Women's health and pregnancy care.",
    icon: 'flower',
    keywords: ['pregnancy', 'periods', 'women', 'maternity', 'pcos'],
  },
]

import type { Testimonial } from '../../types'

/** MOCK DATA: fictional patient stories. Replace with real, consented patient reviews. */
export const testimonialsMock: Testimonial[] = [
  {
    id: 't-1',
    patientName: 'Paulina R.',
    postedAt: '2026-09-13',
    rating: 4.8,
    message:
      'I booked a cardiology consult on my lunch break and had a prescription in my records before I was back at my desk. No waiting room, no stress.',
    doctorName: 'Dr. Robert Salgado',
    doctorSpecialty: 'Cardiologist',
    avatarTone: 1,
  },
  {
    id: 't-2',
    patientName: 'Kiran S.',
    postedAt: '2026-08-29',
    rating: 4.6,
    message:
      'Knowing every doctor on the platform is verified made it easy to pick someone for my father. The slot picker showed exactly when he could be seen.',
    doctorName: 'Dr. Meera Iyer',
    doctorSpecialty: 'Neurologist',
    avatarTone: 2,
  },
  {
    id: 't-3',
    patientName: 'Jordan T.',
    postedAt: '2026-10-02',
    rating: 4.9,
    message:
      'Our daughter had a fever late in the evening. We were talking to a pediatrician within the hour, and she was kind and thorough.',
    doctorName: 'Dr. Priya Nair',
    doctorSpecialty: 'Pediatrician',
    avatarTone: 3,
  },
  {
    id: 't-4',
    patientName: 'Mahesh P.',
    postedAt: '2026-07-18',
    rating: 4.4,
    message:
      'Having my reports, prescriptions and past visits in one place saved me from carrying folders around. Switching doctors no longer means starting over.',
    doctorName: 'Dr. Samuel Okafor',
    doctorSpecialty: 'Orthopedist',
    avatarTone: 4,
  },
  {
    id: 't-5',
    patientName: 'Aisha K.',
    postedAt: '2026-10-21',
    rating: 4.7,
    message:
      'I searched by symptom instead of guessing a specialty, and ended up with the right dermatologist on the first try.',
    doctorName: 'Dr. Kabir Shah',
    doctorSpecialty: 'Dermatologist',
    avatarTone: 5,
  },
  {
    id: 't-6',
    patientName: 'Tom W.',
    postedAt: '2026-11-04',
    rating: 4.5,
    message:
      'Clear pricing, clear timings and a doctor who actually listened. I left a review in under a minute.',
    doctorName: 'Dr. Ananya Mehta',
    doctorSpecialty: 'Dentist',
    avatarTone: 0,
  },
]

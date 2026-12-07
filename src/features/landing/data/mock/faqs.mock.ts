import type { FaqItem } from '../../types'

/** MOCK DATA: draft FAQ answers. Have your team review before launch. */
export const faqsMock: FaqItem[] = [
  {
    id: 'faq-verified',
    question: 'How are doctors verified?',
    answer:
      'Doctors submit their qualifications, registration details and identity proof when they set up a profile. Our admin team reviews these documents and only approves a doctor once they check out. Doctors whose profiles are still under review do not appear in search.',
  },
  {
    id: 'faq-book',
    question: 'How do I book an appointment?',
    answer:
      'Search by doctor, specialty or symptom, pick a doctor, then choose a date and time slot that suits you. You will see the available slots before you commit to anything.',
  },
  {
    id: 'faq-online',
    question: 'Can I consult a doctor online?',
    answer:
      'Yes. Online consultations are available around the clock, so you can talk to a doctor from home. You can also book in-clinic visits when you need an examination in person.',
  },
  {
    id: 'faq-emergency',
    question: 'Is Doctor Qure suitable for emergencies?',
    answer:
      'Doctor Qure includes an emergency call option inside the app, but it is not a replacement for emergency services. If you or someone near you is in immediate danger, call your local emergency number straight away.',
  },
  {
    id: 'faq-records',
    question: 'Where are my prescriptions and health records kept?',
    answer:
      'Prescriptions from your consultations and your health records are stored in your Doctor Qure account, so you can find them again without searching through paperwork.',
  },
  {
    id: 'faq-ai',
    question: 'What is Care AI?',
    answer:
      'Care AI is an assistant inside the app that helps you find the right kind of care. It does not diagnose conditions or replace a doctor’s advice.',
  },
  {
    id: 'faq-join',
    question: 'How can I join as a doctor?',
    answer:
      'Create a doctor profile in four steps: basic information, qualifications and awards, registration and documents, and experience. After you submit, our admin team reviews your profile and you can start receiving appointments once it is approved.',
  },
]

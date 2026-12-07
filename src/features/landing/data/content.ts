import {
  CalendarCheck,
  ClipboardList,
  Clock,
  HandHeart,
  HeartPulse,
  Pill,
  Search,
  ShieldCheck,
  Siren,
  Sparkles,
  Star,
  UserRound,
  Video,
  type LucideIcon,
} from 'lucide-react'

export const sectionIds = {
  hero: 'top',
  services: 'services',
  specializations: 'specializations',
  doctors: 'doctors',
  howItWorks: 'how-it-works',
  benefits: 'benefits',
  forDoctors: 'for-doctors',
  stories: 'stories',
  faqs: 'faqs',
} as const

export interface NavLink {
  label: string
  sectionId: string
}

export const navLinks: NavLink[] = [
  { label: 'Services', sectionId: sectionIds.services },
  { label: 'Specialties', sectionId: sectionIds.specializations },
  { label: 'Find a doctor', sectionId: sectionIds.doctors },
  { label: 'How it works', sectionId: sectionIds.howItWorks },
  { label: 'Why Doctor Qure', sectionId: sectionIds.benefits },
  { label: 'FAQs', sectionId: sectionIds.faqs },
]

export const heroQuickSpecialties = [
  { slug: 'cardiology', label: 'Cardiology' },
  { slug: 'dental-care', label: 'Dental Care' },
  { slug: 'neurology', label: 'Neurology' },
  { slug: 'dermatology', label: 'Dermatology' },
] as const

export const heroTrustPoints: { icon: LucideIcon; label: string }[] = [
  { icon: ShieldCheck, label: 'Credentials reviewed by our admin team' },
  { icon: Clock, label: 'Online consultations, 24/7' },
  { icon: ClipboardList, label: 'Records and prescriptions in one place' },
]

export type ServiceTone = 'surgery' | 'insurance' | 'records' | 'prescription'

export interface ServiceTileContent {
  id: string
  title: string
  description: string
  icon: LucideIcon
  tone: ServiceTone
}

export const serviceTiles: ServiceTileContent[] = [
  {
    id: 'surgeries',
    title: 'Plan Surgeries',
    description: 'Discuss your options with specialists and plan procedures with clear next steps.',
    icon: HandHeart,
    tone: 'surgery',
  },
  {
    id: 'insurance',
    title: 'Health Insurance',
    description: 'Keep your coverage details handy and know what to ask before you book.',
    icon: ShieldCheck,
    tone: 'insurance',
  },
  {
    id: 'records',
    title: 'Health Records',
    description: 'Reports, visit history and prescriptions together in one organized place.',
    icon: ClipboardList,
    tone: 'records',
  },
  {
    id: 'prescriptions',
    title: 'Doctor’s Prescriptions',
    description: 'Prescriptions from every consultation, ready to view whenever you need them.',
    icon: Pill,
    tone: 'prescription',
  },
]

export const consultFeature = {
  icon: Video,
  title: 'Talk to a doctor from anywhere',
  description: 'Consult top doctors online, 24/7. Home, work or on the move, care is a call away.',
  cta: 'Consult Now',
}

export const emergencyFeature = {
  icon: Siren,
  title: 'Emergency Call',
  description:
    'Reach help fast from the Emergency Call tab in the app. In a life-threatening situation, always call your local emergency number first.',
}

export const careAiFeature = {
  icon: Sparkles,
  title: 'Ask Care AI',
  description:
    'Describe how you feel and get pointed toward the right kind of care. Care AI guides you, it never diagnoses.',
}

export interface StepContent {
  icon: LucideIcon
  title: string
  description: string
}

export const howItWorksSteps: StepContent[] = [
  {
    icon: UserRound,
    title: 'Create your account',
    description: 'Sign up with a mobile OTP, or continue with Google or Apple.',
  },
  {
    icon: Search,
    title: 'Find the right doctor',
    description: 'Search by name, specialty or symptom, then compare ratings, experience and distance.',
  },
  {
    icon: CalendarCheck,
    title: 'Book your slot',
    description: 'Pick a date and time that suits you. Consult online or visit the clinic.',
  },
  {
    icon: HeartPulse,
    title: 'Follow up with confidence',
    description: 'Prescriptions and records stay in your account, and you can review every visit.',
  },
]

export interface BenefitContent {
  icon: LucideIcon
  title: string
  description: string
}

export const verifiedBenefit = {
  title: 'Every doctor is verified',
  description:
    'Qualifications, registration council details and identity proof are reviewed by our admin team before a doctor can accept appointments.',
  checks: [
    { label: 'Qualification proof', detail: 'Degree and university confirmed' },
    { label: 'Registration proof', detail: 'Registration number and council confirmed' },
    { label: 'Identity proof', detail: 'Government ID matched to the profile' },
  ],
}

export const supportingBenefits: BenefitContent[] = [
  {
    icon: Clock,
    title: 'Care around the clock',
    description: 'Online consultations are available 24/7, so advice never waits for clinic hours.',
  },
  {
    icon: CalendarCheck,
    title: 'Every appointment at a glance',
    description: 'See upcoming and pending appointments in one list, with the doctor, date and time.',
  },
  {
    icon: ClipboardList,
    title: 'Your health, organized',
    description: 'Records, prescriptions and appointment history live in one place, with no folders to carry.',
  },
  {
    icon: Star,
    title: 'Honest patient reviews',
    description: 'Rate your consultation and read other patients’ stories before you book.',
  },
]

export const doctorHighlights = [
  'Set up your profile in four guided steps',
  'Get your credentials reviewed by our admin team',
  'Manage appointments from a simple calendar',
  'Build trust with verified patient reviews',
] as const

export const doctorProfileSteps = [
  'Basic information',
  'Qualification & awards',
  'Registration & documents',
  'Experience',
] as const

export interface FooterColumn {
  title: string
  links: NavLink[]
}

export const footerColumns: FooterColumn[] = [
  {
    title: 'Explore',
    links: [
      { label: 'Services', sectionId: sectionIds.services },
      { label: 'Specialties', sectionId: sectionIds.specializations },
      { label: 'Find a doctor', sectionId: sectionIds.doctors },
      { label: 'How it works', sectionId: sectionIds.howItWorks },
    ],
  },
  {
    title: 'Patients',
    links: [
      { label: 'Why Doctor Qure', sectionId: sectionIds.benefits },
      { label: 'Patient stories', sectionId: sectionIds.stories },
      { label: 'FAQs', sectionId: sectionIds.faqs },
    ],
  },
  {
    title: 'For doctors',
    links: [
      { label: 'Join Doctor Qure', sectionId: sectionIds.forDoctors },
      { label: 'How verification works', sectionId: sectionIds.benefits },
    ],
  },
]

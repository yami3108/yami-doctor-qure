import { cn } from '@/lib/utils'

interface AvatarTone {
  background: string
  skin: string
  hair: string
  scrubs: string
}

const tones: AvatarTone[] = [
  { background: '#E8FAF4', skin: '#E0AC82', hair: '#2B2320', scrubs: '#01817C' },
  { background: '#E8EEFC', skin: '#C68863', hair: '#1B1B1B', scrubs: '#014845' },
  { background: '#E7E4FF', skin: '#F1C9A5', hair: '#5A3A22', scrubs: '#01817C' },
  { background: '#F9E3E1', skin: '#8D5A3B', hair: '#1B1B1B', scrubs: '#014845' },
  { background: '#DFF8E1', skin: '#D9A07A', hair: '#3B2A1E', scrubs: '#01817C' },
  { background: '#F3FBFB', skin: '#F0BE97', hair: '#1B1B1B', scrubs: '#014845' },
]

interface DoctorAvatarProps {
  tone: number
  className?: string
}

/** Illustrated placeholder portrait. Swap for real doctor photos once the API provides them. */
export function DoctorAvatar({ tone, className }: DoctorAvatarProps) {
  const palette = tones[Math.abs(tone) % tones.length]
  return (
    <svg
      viewBox="0 0 76 83"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={cn('block size-full', className)}
    >
      <rect width="76" height="83" fill={palette.background} />
      <path d="M6 83C6 63 20 56 38 56s32 7 32 27Z" fill="#ffffff" />
      <path d="M27 58 38 78 49 58C44 56 32 56 27 58Z" fill={palette.scrubs} />
      <rect x="33" y="44" width="10" height="14" rx="4" fill={palette.skin} />
      <ellipse cx="38" cy="33" rx="12" ry="14" fill={palette.skin} />
      <path
        d="M25 32C24 19 32 14 39 14c8 0 13 6 12 18-3-6-7-8-13-8s-10 2-13 8Z"
        fill={palette.hair}
      />
      <path
        d="M25 62c-2 11 4 17 13 17s15-6 13-17"
        fill="none"
        stroke="#1b1b1b"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="38" cy="79" r="2.4" fill="#1b1b1b" />
    </svg>
  )
}

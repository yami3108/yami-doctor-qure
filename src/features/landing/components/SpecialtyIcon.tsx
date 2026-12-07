import {
  Baby,
  Bone,
  Brain,
  Droplets,
  Ear,
  Eye,
  Flower,
  HeartPulse,
  Smile,
  Wind,
  type LucideIcon,
  type LucideProps,
} from 'lucide-react'
import type { SpecialtyIconKey } from '../types'

const icons: Record<SpecialtyIconKey, LucideIcon> = {
  'heart-pulse': HeartPulse,
  smile: Smile,
  wind: Wind,
  brain: Brain,
  bone: Bone,
  baby: Baby,
  eye: Eye,
  ear: Ear,
  droplets: Droplets,
  flower: Flower,
}

interface SpecialtyIconProps extends LucideProps {
  name: SpecialtyIconKey
}

export function SpecialtyIcon({ name, ...props }: SpecialtyIconProps) {
  const Icon = icons[name]
  return <Icon aria-hidden="true" {...props} />
}

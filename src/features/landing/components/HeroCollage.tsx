import { Sparkles, Star } from 'lucide-react'
import { DoctorAvatar } from '@/components/DoctorAvatar'
import { AnchorLink } from '@/components/AnchorLink'
import { Badge } from '@/components/ui/badge'
import { buttonVariants } from '@/components/ui/button'
import doctorIllustration from '@/assets/illustrations/doctor-consult.svg'
import { formatAppointment } from '@/lib/format'
import { sectionIds } from '../data/content'

function getSampleAppointment(): string {
  const date = new Date()
  date.setDate(date.getDate() + 1)
  date.setHours(11, 15, 0, 0)
  return formatAppointment(date.toISOString())
}

const sampleAppointment = getSampleAppointment()

export function HeroCollage() {
  return (
    <div className="relative mx-auto w-full min-w-0 max-w-xl sm:pt-4 sm:pb-20">
      <div className="relative overflow-hidden rounded-3xl bg-primary px-5 pt-6 pb-6 sm:min-h-[22rem] sm:px-8 sm:pt-9 sm:pb-24">
        <span className="pointer-events-none absolute -top-16 -right-10 size-56 rounded-full bg-white/10" />
        <span className="pointer-events-none absolute -bottom-20 left-1/3 size-64 rounded-full bg-white/[0.07]" />
        <div className="relative z-10 flex max-w-[62%] flex-col items-start gap-3 sm:max-w-[58%]">
          <h2 className="text-xl leading-tight font-bold text-white sm:text-3xl">Talk to a Doctor from Anywhere</h2>
          <p className="text-sm text-white/90 sm:text-base">Consult top doctors online 24/7</p>
          <AnchorLink
            sectionId={sectionIds.doctors}
            className={buttonVariants({ variant: 'white', size: 'sm', className: 'mt-1' })}
          >
            Consult Now
          </AnchorLink>
        </div>
        <img
          src={doctorIllustration}
          alt=""
          width={220}
          height={260}
          className="pointer-events-none absolute right-0 bottom-0 h-[78%] w-auto max-w-[46%] object-contain object-bottom sm:h-[92%]"
        />
      </div>

      <div className="mt-3 flex flex-col gap-3 sm:contents">
        <div className="flex items-center gap-3 rounded-lg border border-hairline bg-white p-3 shadow-float sm:absolute sm:bottom-0 sm:left-4 sm:w-[21.5rem] sm:p-3.5">
          <div className="h-[4.25rem] w-16 shrink-0 overflow-hidden rounded-md">
            <DoctorAvatar tone={0} />
          </div>
          <div className="flex min-w-0 flex-col gap-1">
            <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
              <p className="text-sm font-bold text-heading">Dr. Robert Salgado</p>
              <Badge variant="success">Upcoming</Badge>
            </div>
            <p className="text-xs text-secondary-text">Cardiologist, 2 miles</p>
            <p className="text-xs text-secondary-text">{sampleAppointment}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 sm:contents">
          <div className="inline-flex items-center gap-2 rounded-full border border-hairline bg-white px-3 py-2 shadow-float sm:absolute sm:top-0 sm:right-6">
            <Star className="size-4 fill-amber-400 text-amber-400" aria-hidden="true" />
            <span className="text-sm font-bold text-heading">4.8</span>
            <span className="text-xs text-secondary-text">Patient rating</span>
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-aqua bg-ai-gradient px-4 py-2.5 text-sm font-semibold text-white shadow-float sm:absolute sm:right-0 sm:bottom-6">
            <Sparkles className="size-4" aria-hidden="true" />
            Ask Care AI
          </div>
        </div>
      </div>
    </div>
  )
}

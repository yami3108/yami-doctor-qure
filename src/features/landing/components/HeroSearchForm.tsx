import { Search } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { scrollToSection } from '@/lib/scroll'
import { sectionIds } from '../data/content'
import { useLandingSearch } from '../hooks/useLandingSearch'

export function HeroSearchForm() {
  const { setSearch } = useLandingSearch()
  const [value, setValue] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSearch({ q: value.trim() || undefined, specialty: undefined })
    scrollToSection(sectionIds.doctors)
  }

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className="flex w-full max-w-xl items-center gap-2 rounded-full border border-border bg-white p-1.5 shadow-card"
    >
      <label htmlFor="hero-search" className="sr-only">
        Search for a doctor, specialty or symptom
      </label>
      <Search className="ml-3 size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
      <Input
        id="hero-search"
        type="search"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Doctor, specialty or symptom"
        autoComplete="off"
        maxLength={80}
        className="h-10 min-w-0 flex-1 border-0 bg-transparent px-1 text-sm shadow-none focus-visible:ring-0 sm:text-base"
      />
      <Button type="submit" className="rounded-full px-4 sm:px-6">
        Search
      </Button>
    </form>
  )
}

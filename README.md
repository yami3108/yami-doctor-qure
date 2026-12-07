
# Doctor Qure landing page

React 19, TypeScript, Vite, Tailwind CSS v4, shadcn/ui (Base UI), TanStack Router, TanStack Query, Axios, Lucide.

Visual identity is taken from the Doctor Qure Figma file (read-only reference).

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type check + production build
npm run preview
npm run lint
```

Copy `.env.example` to `.env` to change settings.

## Mock API

There is no production API yet, so Axios uses a mock adapter (`src/features/landing/services/mockAdapter.ts`)
backed by clearly labelled fixtures in `src/features/landing/data/mock/`. Mock content shows a "Sample data" badge.

To switch to a real API set `VITE_USE_MOCK_API=false` and `VITE_API_BASE_URL`. The expected endpoints are:

- `GET /specialties`
- `GET /doctors?q=&specialty=`
- `GET /doctors/:id/slots?date=YYYY-MM-DD`
- `GET /testimonials`
- `GET /faqs`
- `POST /appointments`

## Structure

```text
src/
  assets/illustrations/        hero illustration
  components/                  shared pieces (Logo, DoctorAvatar, states, AnchorLink)
    layout/                    SiteHeader, MobileNav, SiteFooter, Section, Container
    ui/                        shadcn/ui primitives, restyled to the Figma tokens
  features/landing/
    components/                one file per section, plus their sub-components
    data/                      static marketing content
    data/mock/                 MOCK fixtures (replace with real API data)
    hooks/                     query hooks, search-params hook, scroll helpers
    services/                  Axios API, query options, mock adapter
    types/
  hooks/                       generic hooks
  lib/                         config, api client, query client, formatting, scroll
  router/                      router instance and route tree
  routes/                      root, index and not-found routes
  styles/index.css             Figma design tokens
```

Doctor search and specialty filters live in the URL (`/?q=headache&specialty=neurology`), so results are shareable.

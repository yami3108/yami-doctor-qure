/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_USE_MOCK_API?: string
  readonly VITE_API_BASE_URL?: string
  readonly VITE_MOCK_API_LATENCY_MS?: string
  readonly VITE_MOCK_API_ERROR_RATE?: string
  readonly VITE_PATIENT_APP_URL?: string
  readonly VITE_DOCTOR_APP_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

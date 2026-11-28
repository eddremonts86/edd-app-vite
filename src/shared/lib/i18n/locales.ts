import dk from './locales/dk.json'
import en from './locales/en.json'
import es from './locales/es.json'

// Each top-level key of a locale file is an i18next namespace: useTranslation('landing') reads the
// "landing" object of en.json. Wrapping a whole file in one `translation` namespace left every
// useTranslation('<module>') call without strings, so the UI rendered raw keys.
export const resources = { en, es, dk } as const
export const NAMESPACES = Object.keys(en) as Array<keyof typeof en>

export type SupportedLocale = keyof typeof resources
export const SUPPORTED_LOCALES: SupportedLocale[] = ['en', 'es', 'dk']
export const DEFAULT_LOCALE: SupportedLocale = 'en'

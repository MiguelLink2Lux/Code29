// i18n utility — DIP abstraction layer between components and translations.ts
// Components import from here, never directly from translations.ts

import { translations, type Lang } from '../i18n/translations'
export type { Lang } from '../i18n/translations'

export const DEFAULT_LANG = 'es' as const satisfies Lang

export function resolveBrowserLang(value?: string | null): Lang {
  return value?.toLowerCase().startsWith('es') ? 'es' : 'en'
}

/**
 * Reads the current language from localStorage.
 * Falls back to DEFAULT_LANG if not set or if the value is invalid.
 * Safe to call in client-side scripts only (not during SSR).
 */
export function getLang(): Lang {
  if (typeof localStorage === 'undefined') return DEFAULT_LANG
  const stored = localStorage.getItem('lang')
  if (stored === 'es' || stored === 'en') return stored
  if (typeof navigator !== 'undefined') return resolveBrowserLang(navigator.language)
  return DEFAULT_LANG
}

/**
 * Returns the translation object for a given section and language.
 *
 * Usage:
 *   const t = useTranslations('hero', 'es')
 *   t.tag // → 'THE NEON ARCHITECT'
 */
export function useTranslations<K extends keyof typeof translations>(
  section: K,
  lang: Lang,
): (typeof translations)[K][typeof lang] {
  return translations[section][lang]
}

/**
 * Convert a translation key to a language-specific key.
 * 
 * For example, given key="a11y.menuToggle" and lang="en", this returns "a11y.en.menuToggle".
 * 
 * @param key - The translation key
 * @param lang - The target language
 * @returns The language-specific key
 */
export function toLangKey(key: string, lang: Lang): string {
  const parts = key.split('.')
  return [parts[0], lang, ...parts.slice(1)].join('.')
}

/**
 * Apply aria-label translations to elements with data-i18n-aria-label attribute.
 * 
 * @param root - The root element to search for elements with data-i18n-aria-label
 * @param lang - The language to translate to
 * @param resolve - Function to resolve translation keys into strings
 */
export function applyAriaLabels(root: ParentNode, lang: Lang, resolve: (key: string) => string | null): void {
  const elements = root.querySelectorAll<HTMLElement>('[data-i18n-aria-label]')
  
  elements.forEach((el) => {
    const key = el.dataset.i18nAriaLabel
    if (!key) return
    
    const translation = resolve(key)
    if (translation !== null) {
      el.setAttribute('aria-label', translation)
    }
  })
}

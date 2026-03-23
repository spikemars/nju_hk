/**
 * @file LanguageContext.tsx
 * @description Global language context providing Simplified Chinese, Traditional Chinese and English switching.
 */

import React, { createContext, useContext, useMemo, useState } from 'react'

/**
 * Supported language codes for the site.
 */
export type Language = 'zh-CN' | 'zh-HK' | 'en'

/**
 * Shape of the language context value.
 */
interface LanguageContextValue {
  /** Current active language. */
  language: Language
  /** Setter to update the active language across the app. */
  setLanguage: (language: Language) => void
}

/**
 * Internal React context used by the provider and hook.
 */
const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined,
)

/**
 * Returns an initial language guess from localStorage or browser settings.
 */
const getInitialLanguage = (): Language => {
  if (typeof window === 'undefined') {
    return 'zh-CN'
  }

  const stored = window.localStorage.getItem('site-language')
  if (stored === 'zh-CN' || stored === 'zh-HK' || stored === 'en') {
    return stored
  }

  const browserLang = window.navigator.language.toLowerCase()

  if (browserLang.startsWith('zh')) {
    if (
      browserLang.includes('hk') ||
      browserLang.includes('tw') ||
      browserLang.includes('mo')
    ) {
      return 'zh-HK'
    }
    return 'zh-CN'
  }

  return 'en'
}

/**
 * @description Provider component that keeps the current language in React state and exposes it via context.
 */
export const LanguageProvider: React.FC<React.PropsWithChildren> = ({
  children,
}) => {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage)

  /**
   * Updates current language and persists it to localStorage.
   */
  const setLanguage = (next: Language): void => {
    setLanguageState(next)
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('site-language', next)
    }
  }

  const value = useMemo(
    () => ({
      language,
      setLanguage,
    }),
    [language],
  )

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

/**
 * @description Hook used by components to access and update the current language.
 */
export const useLanguage = (): LanguageContextValue => {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return ctx
}

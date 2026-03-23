/**
 * @file SiteHeader.tsx
 * @description Fixed top navigation bar with logo, main menu, language switch UI and contact button.
 */

import React, { useState } from 'react'
import { Menu } from 'lucide-react'
import { useLanguage, type Language } from '../../i18n/LanguageContext'

/** Menu item definition for the header navigation. */
interface NavItem {
  /** Anchor link target id. */
  targetId: string
  /** Unique key for tracking and localization. */
  key: string
}

/**
 * Returns a localized navigation label.
 */
const getNavLabel = (language: Language, key: string): string => {
  const map: Record<Language, Record<string, string>> = {
    'zh-CN': {
      about: '关于我们',
      services: '我们的服务',
      cases: '成功案例',
      insights: '资源与洞察',
      contact: '联系支持',
    },
    'zh-HK': {
      about: '關於我們',
      services: '我們的服務',
      cases: '成功案例',
      insights: '資源與洞察',
      contact: '聯絡支援',
    },
    en: {
      about: 'About',
      services: 'Services',
      cases: 'Cases',
      insights: 'Insights',
      contact: 'Contact',
    },
  }

  return map[language][key] ?? key
}

/**
 * Returns localized brand tagline under the logo.
 */
const getBrandTagline = (language: Language): string => {
  switch (language) {
    case 'zh-HK':
      return '大灣區實業與項目孵化服務平台'
    case 'en':
      return 'GBA Industrial Setup & Project Incubation'
    default:
      return '大湾区实业与项目孵化服务平台'
  }
}

/**
 * Returns localized contact button text.
 */
const getContactLabel = (language: Language): string => {
  switch (language) {
    case 'zh-HK':
      return '聯絡我們'
    case 'en':
      return 'Contact Us'
    default:
      return '联系我们'
  }
}

/**
 * Smoothly scrolls the viewport to a target section by id.
 */
const scrollToSection = (sectionId: string): void => {
  if (sectionId === 'top') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }

  const element = document.getElementById(sectionId)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

/**
 * @description Top site header with desktop and mobile navigation and language switcher.
 */
export const SiteHeader: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { language, setLanguage } = useLanguage()

  const navItems: NavItem[] = [
    { key: 'about', targetId: 'about' },
    { key: 'services', targetId: 'services' },
    { key: 'cases', targetId: 'cases' },
    { key: 'insights', targetId: 'insights' },
    { key: 'contact', targetId: 'contact' },
  ]

  /**
   * Handles explicit language button click on desktop.
   */
  const handleLanguageClick = (next: Language): void => {
    if (next !== language) {
      setLanguage(next)
    }
  }

  /**
   * Handles clicking on a navigation item: prevent route change and scroll instead.
   */
  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    targetId: string,
  ): void => {
    event.preventDefault()
    setIsMenuOpen(false)
    scrollToSection(targetId)
  }

  /**
   * Handles clicking the logo: scroll to top without changing the route.
   */
  const handleLogoClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
  ): void => {
    event.preventDefault()
    scrollToSection('top')
  }

  return (
    <header className="fixed inset-x-0 top-0 z-30 border-b border-slate-200 bg-white/80 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo block */}
        <a
          href="#top"
          onClick={handleLogoClick}
          className="flex items-center gap-2"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-sm font-semibold text-white">
            NJ
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold text-slate-900">
              南大信息與服務（香港）有限公司
            </span>
            <span className="text-[11px] text-slate-500">
              {getBrandTagline(language)}
            </span>
          </div>
        </a>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item.key}
              href={`#${item.targetId}`}
              onClick={(event) => handleNavClick(event, item.targetId)}
              className="text-sm font-medium text-slate-700 transition-colors hover:text-slate-900"
            >
              {getNavLabel(language, item.key)}
            </a>
          ))}

          {/* Language toggle */}
          <div className="flex items-center rounded-full border border-slate-200 bg-white p-0.5 text-xs font-medium">
            <button
              type="button"
              onClick={() => handleLanguageClick('zh-CN')}
              className={`rounded-full px-2 py-1 ${
                language === 'zh-CN'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              简
            </button>
            <button
              type="button"
              onClick={() => handleLanguageClick('zh-HK')}
              className={`rounded-full px-2 py-1 ${
                language === 'zh-HK'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              繁
            </button>
            <button
              type="button"
              onClick={() => handleLanguageClick('en')}
              className={`rounded-full px-2 py-1 ${
                language === 'en'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              EN
            </button>
          </div>

          {/* Primary contact button */}
          <a
            href="#contact"
            onClick={(event) => handleNavClick(event, 'contact')}
            className="inline-flex items-center rounded-full bg-amber-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-amber-700"
          >
            {getContactLabel(language)}
          </a>
        </nav>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 md:hidden">
          {/* Simple language toggle for mobile */}
          <button
            type="button"
            onClick={() => {
              const order: Language[] = ['zh-CN', 'zh-HK', 'en']
              const currentIndex = order.indexOf(language)
              const next = order[(currentIndex + 1) % order.length]
              setLanguage(next)
            }}
            className="rounded-full border border-slate-200 px-2 py-1 text-xs font-medium text-slate-700"
          >
            {language === 'zh-CN'
              ? '简'
              : language === 'zh-HK'
              ? '繁'
              : 'EN'}
          </button>
          <button
            type="button"
            aria-label="Open navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Mobile menu panel */}
      {isMenuOpen && (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3 text-sm sm:px-6 lg:px-8">
            {navItems.map((item) => (
              <a
                key={item.key}
                href={`#${item.targetId}`}
                onClick={(event) => handleNavClick(event, item.targetId)}
                className="rounded-md px-2 py-2 font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900"
              >
                {getNavLabel(language, item.key)}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(event) => handleNavClick(event, 'contact')}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-amber-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-amber-700"
            >
              {getContactLabel(language)}
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}

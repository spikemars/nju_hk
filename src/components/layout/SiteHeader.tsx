import React, { useState, useEffect } from 'react'
import { useLanguage, type Language } from '../../i18n/LanguageContext'

const NAV_LABELS: Record<Language, Record<string, string>> = {
  'zh-CN': { services: '服务', about: '关于', cases: '案例', insights: '资源', contact: '联系' },
  'zh-HK': { services: '服務', about: '關於', cases: '案例', insights: '資源', contact: '聯絡' },
  en:      { services: 'Services', about: 'About', cases: 'Cases', insights: 'Insights', contact: 'Contact' },
}

const NAV_ITEMS = [
  { key: 'services', id: 'services' },
  { key: 'about',    id: 'about'    },
  { key: 'cases',    id: 'cases'    },
  { key: 'insights', id: 'insights' },
  { key: 'contact',  id: 'contact'  },
]

function scrollTo(id: string) {
  if (id === 'top') { window.scrollTo({ top: 0, behavior: 'smooth' }); return }
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export const SiteHeader: React.FC = () => {
  const { language, setLanguage } = useLanguage()
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const labels = NAV_LABELS[language]

  const handleNav = (e: React.MouseEvent, id: string) => {
    e.preventDefault()
    setMenuOpen(false)
    scrollTo(id)
  }

  const cycleLang = () => {
    const order: Language[] = ['zh-CN', 'zh-HK', 'en']
    setLanguage(order[(order.indexOf(language) + 1) % order.length])
  }

  return (
    <header
      className="hero-anim-nav fixed inset-x-0 top-0 z-30 transition-all duration-300"
      style={{
        height: 48,
        background: scrolled ? 'var(--surface-blur)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border-light)' : '1px solid transparent',
      }}
    >
      <div
        className="mx-auto flex h-full items-center justify-between"
        style={{ maxWidth: 'var(--content-max)', padding: '0 var(--side-pad)' }}
      >
        {/* Logo */}
        <a
          href="#top"
          onClick={(e) => { e.preventDefault(); scrollTo('top') }}
          style={{
            fontFamily: 'var(--font-display, inherit)',
            fontSize: 'var(--type-body)',
            fontWeight: 600,
            color: 'var(--ink-primary)',
            textDecoration: 'none',
            letterSpacing: '-0.01em',
          }}
        >
          南大信息
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center" style={{ gap: 36 }}>
          {NAV_ITEMS.map(({ key, id }) => (
            <a
              key={key}
              href={`#${id}`}
              onClick={(e) => handleNav(e, id)}
              style={{
                fontFamily: '"JetBrains Mono", monospace',
                fontSize: 'var(--type-caption)',
                fontWeight: 400,
                color: 'var(--ink-secondary)',
                textDecoration: 'none',
                letterSpacing: '0.02em',
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => { (e.target as HTMLElement).style.color = 'var(--ink-primary)' }}
              onMouseLeave={(e) => { (e.target as HTMLElement).style.color = 'var(--ink-secondary)' }}
            >
              {labels[key]}
            </a>
          ))}

          {/* Language toggle */}
          <div className="flex items-center" style={{ gap: 4, fontFamily: '"JetBrains Mono", monospace', fontSize: 'var(--type-label)' }}>
            {(['zh-CN', 'zh-HK', 'en'] as Language[]).map((lang, i) => (
              <React.Fragment key={lang}>
                {i > 0 && (
                  <span style={{ color: 'var(--ink-quaternary)', margin: '0 2px' }}>|</span>
                )}
                <button
                  type="button"
                  onClick={() => setLanguage(lang)}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: '2px 4px',
                    cursor: 'pointer',
                    color: language === lang ? 'var(--ink-primary)' : 'var(--ink-tertiary)',
                    fontFamily: '"JetBrains Mono", monospace',
                    fontSize: 'var(--type-label)',
                    transition: 'color 0.2s',
                  }}
                >
                  {lang === 'zh-CN' ? '简' : lang === 'zh-HK' ? '繁' : 'EN'}
                </button>
              </React.Fragment>
            ))}
          </div>
        </nav>

        {/* Mobile controls */}
        <div className="flex md:hidden items-center" style={{ gap: 12 }}>
          <button
            type="button"
            onClick={cycleLang}
            style={{
              background: 'none',
              border: 'none',
              fontFamily: '"JetBrains Mono", monospace',
              fontSize: 'var(--type-label)',
              color: 'var(--ink-tertiary)',
              cursor: 'pointer',
              padding: '4px 6px',
            }}
          >
            {language === 'zh-CN' ? '简' : language === 'zh-HK' ? '繁' : 'EN'}
          </button>
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setMenuOpen(o => !o)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, display: 'flex', flexDirection: 'column', gap: 6 }}
          >
            <span
              style={{
                display: 'block', width: 20, height: 1,
                background: 'var(--ink-primary)',
                transition: 'transform 0.2s',
                transform: menuOpen ? 'translateY(3.5px) rotate(45deg)' : 'none',
              }}
            />
            <span
              style={{
                display: 'block', width: 20, height: 1,
                background: 'var(--ink-primary)',
                transition: 'transform 0.2s',
                transform: menuOpen ? 'translateY(-3.5px) rotate(-45deg)' : 'none',
              }}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div
          className="md:hidden"
          style={{
            position: 'fixed',
            inset: 0,
            top: 48,
            background: 'var(--bg-primary)',
            zIndex: 29,
            display: 'flex',
            flexDirection: 'column',
            padding: '48px var(--side-pad)',
            gap: 0,
          }}
        >
          {NAV_ITEMS.map(({ key, id }) => (
            <a
              key={key}
              href={`#${id}`}
              onClick={(e) => handleNav(e, id)}
              style={{
                fontFamily: '"JetBrains Mono", monospace',
                fontSize: 'var(--type-title)',
                fontWeight: 400,
                color: 'var(--ink-primary)',
                textDecoration: 'none',
                padding: '20px 0',
                borderBottom: '1px solid var(--border-light)',
                letterSpacing: '0.02em',
              }}
            >
              {labels[key]}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}

export default SiteHeader

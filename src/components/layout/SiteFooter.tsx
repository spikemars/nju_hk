import React from 'react'
import { useLanguage, type Language } from '../../i18n/LanguageContext'
import { useReveal } from '../../hooks/use-reveal'

const NAV_LINKS: Record<Language, Array<{ label: string; id: string }>> = {
  'zh-CN': [
    { label: '服务', id: 'services' },
    { label: '关于我们', id: 'about' },
    { label: '联系', id: 'contact' },
  ],
  'zh-HK': [
    { label: '服務', id: 'services' },
    { label: '關於我們', id: 'about' },
    { label: '聯絡', id: 'contact' },
  ],
  en: [
    { label: 'Services', id: 'services' },
    { label: 'About',    id: 'about'    },
    { label: 'Contact',  id: 'contact'  },
  ],
}

const COMPANY: Record<Language, { name: string; desc: string }> = {
  'zh-CN': {
    name: '南大信息与服务（香港）有限公司',
    desc: '粤港澳大湾区跨境创业服务',
  },
  'zh-HK': {
    name: '南大信息與服務（香港）有限公司',
    desc: '粵港澳大灣區跨境創業服務',
  },
  en: {
    name: 'Nanda Information & Services (Hong Kong) Limited',
    desc: 'Cross-border entrepreneurship services across the GBA',
  },
}

export const SiteFooter: React.FC = () => {
  const { language } = useLanguage()
  const company = COMPANY[language]
  const links = NAV_LINKS[language]
  const { ref, visible } = useReveal(0.05)

  const scrollTo = (e: React.MouseEvent, id: string) => {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <footer
      ref={ref}
      style={{
        background: 'var(--bg-primary)',
        borderTop: '1px solid var(--border)',
        paddingTop: 80,
        paddingBottom: 0,
      }}
    >
      <div
        style={{
          maxWidth: 'var(--content-max)',
          margin: '0 auto',
          padding: '0 var(--side-pad)',
        }}
      >
        {/* Three-column layout */}
        <div
          className={`reveal${visible ? ' visible' : ''}`}
          style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr',
            gap: 'clamp(32px, 5vw, 80px)',
            paddingBottom: 60,
          }}
        >
          {/* Left — wordmark + description */}
          <div>
            <div
              style={{
                fontSize: 'var(--type-caption)',
                fontWeight: 600,
                color: 'var(--ink-primary)',
                marginBottom: 10,
                lineHeight: 1.4,
              }}
            >
              {company.name}
            </div>
            <div
              style={{
                fontSize: 'var(--type-caption)',
                color: 'var(--ink-tertiary)',
                lineHeight: 1.6,
              }}
            >
              {company.desc}
            </div>
          </div>

          {/* Center — quick links */}
          <div>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {links.map(({ label, id }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={(e) => scrollTo(e, id)}
                  style={{
                    fontSize: 'var(--type-caption)',
                    color: 'var(--ink-secondary)',
                    textDecoration: 'none',
                    transition: 'color 0.2s',
                    width: 'fit-content',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'var(--ink-primary)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'var(--ink-secondary)')}
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>

          {/* Right — contact coords */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div
              style={{
                fontFamily: '"JetBrains Mono", monospace',
                fontSize: 'var(--type-label)',
                color: 'var(--ink-quaternary)',
                letterSpacing: '0.08em',
              }}
            >
              Hong Kong · 22.3°N 114.2°E
            </div>
            <a
              href="mailto:enquiry@nju.hk"
              style={{
                fontSize: 'var(--type-caption)',
                color: 'var(--ink-secondary)',
                textDecoration: 'none',
                transition: 'color 0.2s',
                width: 'fit-content',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--ink-secondary)')}
            >
              enquiry@nju.hk
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: '1px solid var(--border-light)',
            padding: '20px 0 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span
            style={{
              fontFamily: '"JetBrains Mono", monospace',
              fontSize: 'var(--type-label)',
              color: 'var(--ink-quaternary)',
              letterSpacing: '0.04em',
            }}
          >
            © {new Date().getFullYear()} NJU Info &amp; Services (HK) Ltd.
          </span>
          <span
            style={{
              fontFamily: '"JetBrains Mono", monospace',
              fontSize: 'var(--type-label)',
              color: 'var(--ink-quaternary)',
              letterSpacing: '0.12em',
            }}
          >
            NJU.HK
          </span>
        </div>
      </div>
    </footer>
  )
}

export default SiteFooter

import React from 'react'
import { useLanguage, type Language } from '../../i18n/LanguageContext'

const COPY: Record<Language, {
  label: string
  line1: string
  line2: string
  sub: string
  cta: string
}> = {
  'zh-CN': {
    label: 'CROSS-BORDER SERVICES',
    line1: '跨境',
    line2: '创业落地',
    sub:   '粤港澳大湾区一站式创业服务',
    cta:   '了解我们的服务',
  },
  'zh-HK': {
    label: 'CROSS-BORDER SERVICES',
    line1: '跨境',
    line2: '創業落地',
    sub:   '粵港澳大灣區一站式創業服務',
    cta:   '了解我們的服務',
  },
  en: {
    label: 'CROSS-BORDER SERVICES',
    line1: 'Cross-Border',
    line2: 'Startup Landing',
    sub:   'End-to-end entrepreneurship services across the Greater Bay Area',
    cta:   'Explore our services',
  },
}

export const HeroSection: React.FC = () => {
  const { language } = useLanguage()
  const c = COPY[language]

  const scrollToServices = (e: React.MouseEvent) => {
    e.preventDefault()
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      aria-label="Hero"
      style={{
        minHeight: '100vh',
        background: 'var(--bg-primary)',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}
    >
      {/* Background SVG network — barely visible texture */}
      <div
        aria-hidden
        className="hero-anim-svg"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          opacity: 0.18,
        }}
      >
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 100 100"
          preserveAspectRatio="xMidYMid slice"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
        >
          <line x1="72%" y1="72%" x2="55%" y2="38%" stroke="var(--border)" strokeWidth="0.35" />
          <line x1="55%" y1="38%" x2="30%" y2="22%" stroke="var(--border)" strokeWidth="0.35" />
          <line x1="72%" y1="72%" x2="85%" y2="55%" stroke="var(--border)" strokeWidth="0.35" />
          <line x1="55%" y1="38%" x2="85%" y2="55%" stroke="var(--border)" strokeWidth="0.35" />
          <line x1="30%" y1="22%" x2="18%" y2="60%" stroke="var(--border)" strokeWidth="0.35" />
          <line x1="18%" y1="60%" x2="55%" y2="38%" stroke="var(--border)" strokeWidth="0.35" strokeDasharray="1.2 1.2" />
          <circle cx="72%" cy="72%" r="0.6%" fill="var(--border)" />
          <circle cx="55%" cy="38%" r="0.6%" fill="var(--border)" />
          <circle cx="30%" cy="22%" r="0.6%" fill="var(--border)" />
          <circle cx="85%" cy="55%" r="0.6%" fill="var(--border)" />
          <circle cx="18%" cy="60%" r="0.6%" fill="var(--border)" />
        </svg>
      </div>

      {/* Ghost character */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          right: '-2%',
          top: '50%',
          transform: 'translateY(-50%)',
          fontSize: '32vw',
          fontWeight: 900,
          color: 'var(--ink-primary)',
          opacity: 0.025,
          lineHeight: 1,
          userSelect: 'none',
          pointerEvents: 'none',
        }}
      >
        湾
      </div>

      {/* Coordinate label */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          bottom: 36,
          right: 'var(--side-pad)',
          fontFamily: '"JetBrains Mono", "SF Mono", monospace',
          fontSize: 11,
          letterSpacing: '0.12em',
          color: 'var(--ink-quaternary)',
          userSelect: 'none',
        }}
      >
        22.3°N 114.2°E
      </div>

      {/* Content — left-weighted */}
      <div
        style={{
          maxWidth: 'var(--content-max)',
          width: '100%',
          margin: '0 auto',
          padding: '0 var(--side-pad)',
          paddingTop: 80,
        }}
      >
        <div style={{ maxWidth: '62%' }}>
          {/* Label */}
          <div className="hero-anim-label section-label" style={{ marginBottom: 32 }}>
            {c.label}
          </div>

          {/* Headline block */}
          <div className="hero-anim-headline">
            <div
              style={{
                fontSize: 'var(--type-hero)',
                fontWeight: 900,
                color: 'var(--ink-primary)',
                lineHeight: 0.95,
                letterSpacing: '-0.02em',
              }}
            >
              {c.line1}
            </div>
            <div
              style={{
                fontSize: 'var(--type-display)',
                fontWeight: 700,
                color: 'var(--ink-primary)',
                lineHeight: 1.0,
                letterSpacing: '-0.02em',
                marginTop: '0.1em',
              }}
            >
              {c.line2}
            </div>
          </div>

          {/* Sub */}
          <div
            className="hero-anim-sub"
            style={{
              fontSize: 'var(--type-subtitle)',
              fontWeight: 400,
              color: 'var(--ink-secondary)',
              marginTop: 28,
              lineHeight: 1.5,
              maxWidth: 480,
            }}
          >
            {c.sub}
          </div>

          {/* CTA */}
          <div className="hero-anim-cta" style={{ marginTop: 52 }}>
            <a
              href="#services"
              onClick={scrollToServices}
              className="accent-link"
              style={{ fontSize: 'var(--type-body)' }}
            >
              {c.cta}&nbsp;<span className="arrow">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection

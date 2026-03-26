import React from 'react'
import { useLanguage, type Language } from '../../i18n/LanguageContext'
import { useReveal } from '../../hooks/use-reveal'

const COPY: Record<Language, { question: string; sub: string; cta: string }> = {
  'zh-CN': {
    question: '准备好了？',
    sub:      '让我们开始您的跨境创业之旅',
    cta:      '联系我们',
  },
  'zh-HK': {
    question: '準備好了？',
    sub:      '讓我們開始您的跨境創業之旅',
    cta:      '聯絡我們',
  },
  en: {
    question: 'Ready?',
    sub:      "Let's start your cross-border entrepreneurship journey",
    cta:      'Get in touch',
  },
}

export const CTASection: React.FC = () => {
  const { language } = useLanguage()
  const c = COPY[language]
  const { ref, visible } = useReveal(0.3)

  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault()
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      aria-label="Call to action"
      style={{
        minHeight: '100vh',
        background: 'var(--bg-primary)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        ref={ref}
        style={{ textAlign: 'center', padding: '0 var(--side-pad)' }}
      >
        {/* Main question */}
        <div
          className={`reveal${visible ? ' visible' : ''}`}
          style={{
            fontSize: 'var(--type-display)',
            fontWeight: 700,
            color: 'var(--ink-primary)',
            lineHeight: 1.0,
            letterSpacing: '-0.02em',
          }}
        >
          {c.question}
        </div>

        {/* Sub */}
        <div
          className={`reveal${visible ? ' visible delay-1' : ''}`}
          style={{
            fontSize: 'var(--type-subtitle)',
            fontWeight: 400,
            color: 'var(--ink-secondary)',
            marginTop: 16,
            lineHeight: 1.4,
          }}
        >
          {c.sub}
        </div>

        {/* CTA link */}
        <div
          className={`reveal${visible ? ' visible delay-2' : ''}`}
          style={{ marginTop: 52 }}
        >
          <a
            href="#contact"
            onClick={scrollToContact}
            className="accent-link"
            style={{ fontSize: 'var(--type-title)' }}
          >
            {c.cta}&nbsp;<span className="arrow">→</span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default CTASection

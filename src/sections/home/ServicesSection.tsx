import React from 'react'
import { useLanguage, type Language } from '../../i18n/LanguageContext'
import { useReveal } from '../../hooks/use-reveal'

const COPY: Record<Language, {
  label: string
  headline: string
  sub: string
  s1: { num: string; title: string; tagline: string; desc: string; tags: string[]; more: string }
  s2: { num: string; title: string; tagline: string; desc: string; tags: string[]; more: string }
}> = {
  'zh-CN': {
    label: 'SERVICES',
    headline: '我们做什么',
    sub: '两大核心业务，覆盖跨境创业全链条',
    s1: {
      num: '01',
      title: '开办实业',
      tagline: '香港及大湾区企业设立与运营',
      desc: '为在香港及大湾区设立与经营实体提供一站式实务支持。从公司注册、银行开户到合规运营，全程陪同。',
      tags: ['公司注册', '合规咨询', '运营搭建'],
      more: '了解更多',
    },
    s2: {
      num: '02',
      title: '商业项目孵化',
      tagline: '优质项目成长加速',
      desc: '为优质项目设计从城市选址、资源对接到成长孵化的完整路径。扎根大湾区生态，加速落地与扩张。',
      tags: ['选址分析', '资源网络', '成长加速'],
      more: '了解更多',
    },
  },
  'zh-HK': {
    label: 'SERVICES',
    headline: '我們做什麼',
    sub: '兩大核心業務，覆蓋跨境創業全鏈條',
    s1: {
      num: '01',
      title: '開辦實業',
      tagline: '香港及大灣區企業設立與運營',
      desc: '為在香港及大灣區設立與經營實體提供一站式實務支持。從公司註冊、銀行開戶到合規運營，全程陪同。',
      tags: ['公司註冊', '合規諮詢', '運營搭建'],
      more: '了解更多',
    },
    s2: {
      num: '02',
      title: '商業項目孵化',
      tagline: '優質項目成長加速',
      desc: '為優質項目設計從城市選址、資源對接到成長孵化的完整路徑。扎根大灣區生態，加速落地與擴張。',
      tags: ['選址分析', '資源網絡', '成長加速'],
      more: '了解更多',
    },
  },
  en: {
    label: 'SERVICES',
    headline: 'What We Do',
    sub: 'Two core services covering the full cross-border entrepreneurship journey',
    s1: {
      num: '01',
      title: 'Industrial Establishment',
      tagline: 'Company setup & operations in HK and the GBA',
      desc: 'End-to-end support for establishing and operating entities in Hong Kong and the Greater Bay Area — from incorporation and banking to compliance and ongoing operations.',
      tags: ['Incorporation', 'Compliance', 'Operations'],
      more: 'Learn more',
    },
    s2: {
      num: '02',
      title: 'Project Incubation',
      tagline: 'Growth acceleration for quality projects',
      desc: 'A complete path from city selection and resource matching to full-scale incubation. Rooted in the GBA ecosystem, accelerating market entry and expansion.',
      tags: ['Site selection', 'Resource network', 'Growth acceleration'],
      more: 'Learn more',
    },
  },
}

const ServiceCol: React.FC<{
  num: string
  title: string
  tagline: string
  desc: string
  tags: string[]
  more: string
  padLeft?: boolean
  scrollToContact: (e: React.MouseEvent) => void
}> = ({ num, title, tagline, desc, tags, more, padLeft, scrollToContact }) => {
  const [hovered, setHovered] = React.useState(false)
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: padLeft ? '48px 0 48px 40px' : '48px 40px 48px 0',
        transition: 'background 0.5s',
        background: hovered ? 'var(--bg-elevated)' : 'transparent',
      }}
    >
      <div style={{
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: 'var(--type-title)',
        fontWeight: 200,
        color: 'var(--ink-quaternary)',
        lineHeight: 1,
        marginBottom: 20,
        letterSpacing: '-0.02em',
      }}>
        {num}
      </div>
      <div style={{
        fontSize: 'var(--type-title)',
        fontWeight: 700,
        color: 'var(--ink-primary)',
        lineHeight: 1.1,
        letterSpacing: '-0.01em',
        marginBottom: 10,
      }}>
        {title}
      </div>
      <div style={{
        fontSize: 'var(--type-body)',
        fontWeight: 400,
        color: 'var(--ink-secondary)',
        marginBottom: 24,
      }}>
        {tagline}
      </div>
      <div style={{
        fontSize: 'var(--type-body)',
        fontWeight: 400,
        color: 'var(--ink-secondary)',
        lineHeight: 1.7,
        maxWidth: 420,
        marginBottom: 28,
      }}>
        {desc}
      </div>
      <div style={{
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: 'var(--type-caption)',
        color: 'var(--ink-tertiary)',
        letterSpacing: '0.04em',
        marginBottom: 32,
      }}>
        {tags.join(' · ')}
      </div>
      <a
        href="#contact"
        onClick={scrollToContact}
        className="accent-link"
        style={{ fontSize: 'var(--type-body)' }}
      >
        {more}&nbsp;<span className="arrow">→</span>
      </a>
    </div>
  )
}

export const ServicesSection: React.FC = () => {
  const { language } = useLanguage()
  const c = COPY[language]
  const { ref, visible } = useReveal()

  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault()
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      style={{
        background: 'var(--bg-secondary)',
        paddingTop: 'var(--section-gap)',
        paddingBottom: 'var(--section-gap)',
      }}
    >
      <div style={{ maxWidth: 'var(--content-max)', margin: '0 auto', padding: '0 var(--side-pad)' }}>
        <div className="section-label" style={{ marginBottom: 32 }}>{c.label}</div>
        <div ref={ref} className={`reveal${visible ? ' visible' : ''}`}>
          <h2
            id="services-heading"
            style={{
              fontSize: 'var(--type-display)',
              fontWeight: 700,
              color: 'var(--ink-primary)',
              lineHeight: 1.0,
              letterSpacing: '-0.02em',
              marginBottom: 16,
            }}
          >
            {c.headline}
          </h2>
          <p style={{ fontSize: 'var(--type-body)', color: 'var(--ink-secondary)', marginBottom: 72 }}>
            {c.sub}
          </p>
        </div>

        {/* Two-column split with vertical separator */}
        <div style={{ display: 'grid', gridTemplateColumns: '55fr 1px 45fr' }}>
          <ServiceCol {...c.s1} scrollToContact={scrollToContact} />
          <div style={{ background: 'var(--border-light)', margin: '48px 0' }} />
          <ServiceCol {...c.s2} padLeft scrollToContact={scrollToContact} />
        </div>
      </div>
    </section>
  )
}

export default ServicesSection

/**
 * @file HeroSection.tsx
 * @description Main hero block with localized headline, subcopy, primary CTA and key visual.
 */

import React from 'react'
import { useLanguage, type Language } from '../../i18n/LanguageContext'

/**
 * Copy structure for the hero section.
 */
interface HeroCopy {
  /** Small eyebrow text above the title. */
  eyebrow: string
  /** First line of the main title. */
  titleLine1: string
  /** Second line of the main title. */
  titleLine2: string
  /** Supporting paragraph under the title. */
  subtitle: string
  /** Primary CTA label. */
  primaryCta: string
  /** Secondary CTA label. */
  secondaryCta: string
  /** Highlight metrics shown under the CTAs. */
  metrics: {
    title: string
    description: string
  }[]
  /** Floating card subtitle. */
  floatingSubtitle: string
  /** Floating card description. */
  floatingBody: string
}

/**
 * Localized copy for the hero section.
 */
const HERO_COPY: Record<Language, HeroCopy> = {
  'zh-CN': {
    eyebrow: 'HONG KONG · GBA · ENTREPRENEURSHIP',
    titleLine1: '专注为粤港澳大湾区创业者与跨境项目',
    titleLine2: '提供从落地到孵化的全周期、一体化解决方案',
    subtitle:
      '南大信息与服务（香港）有限公司，由具纪律部队及公务员背景的南京大学校友团队在香港创立，依托大湾区深厚的校友与制度资源网络，为有志于在大湾区开办实业与推进商业项目的团队提供可落地的行动方案。',
    primaryCta: '了解我们的服务',
    secondaryCta: '预约咨询',
    metrics: [
      {
        title: '两大业务板块',
        description: '开办实业 · 商业项目孵化',
      },
      {
        title: '跨境视角',
        description: '兼顾香港与内地制度与营商环境差异',
      },
      {
        title: '校友信任网络',
        description: '基于真实长期关系累积的合作基础',
      },
    ],
    floatingSubtitle: 'GBA LANDING SUPPORT',
    floatingBody:
      '围绕政策、实务与资源，为赴港与大湾区项目设计清晰的落地路径与执行节奏。',
  },
  'zh-HK': {
    eyebrow: 'HONG KONG · GBA · ENTREPRENEURSHIP',
    titleLine1: '專注為粵港澳大灣區創業者與跨境項目',
    titleLine2: '提供從落地到孵化的全週期、一體化解決方案',
    subtitle:
      '南大信息與服務（香港）有限公司，由具紀律部隊及公務員背景的南京大學校友團隊於香港創立，依託大灣區深厚的校友與制度資源網絡，為有志於在大灣區開辦實業與推進商業項目的團隊提供可落地的行動方案。',
    primaryCta: '了解我們的服務',
    secondaryCta: '預約諮詢',
    metrics: [
      {
        title: '兩大業務板塊',
        description: '開辦實業 · 商業項目孵化',
      },
      {
        title: '跨境視角',
        description: '兼顧香港與內地制度與營商環境差異',
      },
      {
        title: '校友信任網絡',
        description: '建立於真實長期關係的合作基礎',
      },
    ],
    floatingSubtitle: 'GBA LANDING SUPPORT',
    floatingBody:
      '圍繞政策、實務與資源，為赴港與大灣區項目設計清晰的落地路徑與執行節奏。',
  },
  en: {
    eyebrow: 'HONG KONG · GBA · ENTREPRENEURSHIP',
    titleLine1:
      'Focused on entrepreneurs and cross-border projects in the GBA,',
    titleLine2:
      'delivering end-to-end solutions from landing to incubation',
    subtitle:
      'Nanda Information &amp; Services (Hong Kong) Limited is founded by Nanjing University alumni with disciplined services and civil service backgrounds. Leveraging a strong alumni and institutional network across the Greater Bay Area, we turn policies and resources into actionable plans for your business.',
    primaryCta: 'Explore our services',
    secondaryCta: 'Book a consultation',
    metrics: [
      {
        title: 'Two core segments',
        description: 'Industrial establishment · Project incubation',
      },
      {
        title: 'Cross-border lens',
        description: 'Bridging Hong Kong and Mainland regulatory regimes',
      },
      {
        title: 'Trusted network',
        description: 'Rooted in long-term alumni and professional ties',
      },
    ],
    floatingSubtitle: 'GBA LANDING SUPPORT',
    floatingBody:
      'Integrating policy, execution and resources to design a clear landing path for ventures in Hong Kong and the GBA.',
  },
}

/**
 * @description First-screen hero section introducing the core value proposition.
 */
export const HeroSection: React.FC = () => {
  const { language } = useLanguage()
  const copy = HERO_COPY[language]

  return (
    <section
      id="top"
      className="border-b border-slate-200 bg-slate-50/80"
      aria-labelledby="hero-heading"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:flex-row lg:gap-16 lg:px-8">
        {/* Text column */}
        <div className="w-full max-w-xl space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">
            {copy.eyebrow}
          </p>
          <h1
            id="hero-heading"
            className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl"
          >
            {copy.titleLine1}
            <span className="block text-slate-900/90">
              {copy.titleLine2}
            </span>
          </h1>
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
            {copy.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#services"
              className="inline-flex items-center rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
            >
              {copy.primaryCta}
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-900"
            >
              {copy.secondaryCta}
            </a>
          </div>

          <dl className="mt-4 grid grid-cols-2 gap-4 text-xs text-slate-600 sm:text-sm md:grid-cols-3">
            {copy.metrics.map((metric) => (
              <div key={metric.title}>
                <dt className="font-semibold text-slate-900">
                  {metric.title}
                </dt>
                <dd className="mt-1">{metric.description}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Visual column */}
        <div className="relative w-full max-w-md lg:max-w-lg">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-900/5 shadow-sm">
            <img
              src="https://pub-cdn.sider.ai/u/U0W8HE6K4X/web-coder/69afdcaafd11fbc8fc98eba9/resource/0a3f0c06-2aaa-429c-b672-6de39d297906.jpg"
              alt="Hong Kong skyline and business district representing cross-border opportunities"
              className="h-72 w-full object-cover sm:h-80 lg:h-96"
            />
          </div>
          {/* Floating info card to enhance trust and depth */}
          <div className="absolute -bottom-6 right-4 w-56 rounded-2xl border border-slate-200 bg-white/90 p-4 shadow-md backdrop-blur-sm">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
              {copy.floatingSubtitle}
            </p>
            <p className="mt-2 text-sm font-semibold text-slate-900">
              GBA · Policy · Practice · Network
            </p>
            <p className="mt-1 text-xs text-slate-600">
              {copy.floatingBody}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
/**
 * @file CTASection.tsx
 * @description Final call-to-action band encouraging users to start their GBA journey.
 */

import React from 'react'
import { useLanguage, type Language } from '../../i18n/LanguageContext'

/**
 * Returns localized CTA copy.
 */
const getCtaCopy = (
  language: Language,
): { title: string; body: string; button: string } => {
  if (language === 'en') {
    return {
      title: 'Start your Greater Bay Area journey',
      body:
        'Whether you are considering setting up an entity in Hong Kong or looking for the right GBA city and partners, we are ready to be your trusted first stop.',
      button: 'Talk to us',
    }
  }

  if (language === 'zh-HK') {
    return {
      title: '開啟您的大灣區發展之旅',
      body:
        '無論您正考慮赴港設立實體，還是為項目尋找合適的落地城市與合作夥伴，我們都樂意成為您可信賴的第一站。',
      button: '立即諮詢',
    }
  }

  return {
    title: '开启您的大湾区发展之旅',
    body:
      '无论您正考虑赴港设立实体，还是在为项目寻找合适的落地城市与合作伙伴，我们都乐意成为您可信赖的第一站。',
    button: '立即咨询',
  }
}

/**
 * @description Bottom CTA encouraging immediate consultation.
 */
export const CTASection: React.FC = () => {
  const { language } = useLanguage()
  const copy = getCtaCopy(language)

  return (
    <section className="bg-slate-900" aria-labelledby="cta-heading">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2
              id="cta-heading"
              className="text-xl font-semibold tracking-tight text-white sm:text-2xl"
            >
              {copy.title}
            </h2>
            <p className="mt-2 text-sm text-slate-200 sm:text-base">
              {copy.body}
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center rounded-full bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-amber-400"
          >
            {copy.button}
          </a>
        </div>
      </div>
    </section>
  )
}
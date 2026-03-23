/**
 * @file CasesSection.tsx
 * @description Section to showcase successful cases in a card layout.
 */

import React from 'react'
import { SectionHeader } from '../../components/common/SectionHeader'
import { useLanguage, type Language } from '../../i18n/LanguageContext'

/**
 * Single case card data.
 */
interface CaseCard {
  /** Client or project type label. */
  clientType: string
  /** Service categories involved. */
  services: string
  /** Short challenge description. */
  challenge: string
  /** Short solution description. */
  solution: string
  /** Result summary, preferably with numbers. */
  result: string
}

/**
 * Returns localized placeholder cases.
 */
const getCases = (
  language: Language,
): { title: string; subtitle: string; cards: CaseCard[] } => {
  if (language === 'en') {
    return {
      title: 'Case Highlights',
      subtitle:
        'We have supported entrepreneurs and enterprises in landing and scaling their businesses across the Greater Bay Area. The following examples illustrate our typical engagement structure. They can be replaced with your real projects at launch.',
      cards: [
        {
          clientType: 'Tech start-up · SaaS',
          services: 'Industrial establishment + Project incubation',
          challenge:
            'Needed to quickly set up an operating entity in Hong Kong and access pilot scenarios in the GBA.',
          solution:
            'Assisted with company incorporation, banking arrangements and compliance advisory, while connecting the team with industrial parks and potential pilot customers.',
          result:
            'Completed setup and first batch of pilots within three months, paving the way for subsequent fundraising.',
        },
        {
          clientType: 'Manufacturing upgrade · Family business',
          services: 'Industrial establishment',
          challenge:
            'Sought to leverage a Hong Kong platform for international procurement and settlement but lacked cross-border structuring experience.',
          solution:
            'Reviewed cross-border workflows, designed a Hong Kong–Mainland corporate structure and coordinated tax and legal advisors.',
          result:
            'Optimised logistics and capital flows, reducing overall operating costs by around 15% under a compliant framework.',
        },
      ],
    }
  }

  if (language === 'zh-HK') {
    return {
      title: '成功案例',
      subtitle:
        '我們陪伴並助力眾多創業者與企業在大灣區落地生根、穩步成長。以下案例為結構示意，正式上線時可替換為您提供的真實項目。',
      cards: [
        {
          clientType: '科技初創 · SaaS',
          services: '開辦實業 + 項目孵化',
          challenge:
            '需要在香港快速設立營運主體，並對接大灣區試點場景。',
          solution:
            '協助完成公司註冊、銀行開戶及合規顧問配置，並對接灣區產業園與潛在試點客戶。',
          result: '3 個月內完成設立並落地首批試點，獲得後續融資意向。',
        },
        {
          clientType: '製造業升級 · 家族企業',
          services: '開辦實業',
          challenge:
            '希望利用香港平台進行國際採購與結算，缺乏跨境架構經驗。',
          solution:
            '梳理跨境業務流程，設計香港與內地公司協同架構，並對接稅務與法律專業機構。',
          result: '在合規前提下降低綜合運營成本約 15%。',
        },
      ],
    }
  }

  return {
    title: '成功案例',
    subtitle:
      '我们陪伴并助力众多创业者与企业在大湾区落地生根、稳步成长。以下案例为结构示意，正式上线时可替换为您提供的真实项目。',
    cards: [
      {
        clientType: '科技初创 · SaaS',
        services: '开办实业 + 项目孵化',
        challenge:
          '需要在香港快速设立运营主体，并对接大湾区试点场景。',
        solution:
          '协助完成公司注册、银行开户及合规顾问配置，并对接湾区产业园与潜在试点客户。',
        result: '3 个月内完成设立并落地首批试点，获得后续融资意向。',
      },
      {
        clientType: '制造业升级 · 家族企业',
        services: '开办实业',
        challenge:
          '希望利用香港平台进行国际采购与结算，缺乏跨境架构经验。',
        solution:
          '梳理跨境业务流程，设计香港与内地公司协同架构，并对接税务与法律专业机构。',
        result: '在合规前提下降低综合运营成本约 15%。',
      },
    ],
  }
}

/**
 * @description Showcases representative cases; uses placeholder content until real data is provided.
 */
export const CasesSection: React.FC = () => {
  const { language } = useLanguage()
  const { title, subtitle, cards } = getCases(language)

  return (
    <section
      id="cases"
      className="border-b border-slate-200 bg-slate-50/70"
      aria-labelledby="cases-heading"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeader
          eyebrow="CASES"
          title={title}
          subtitle={subtitle}
        />

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {cards.map((card) => (
            <article
              key={card.clientType}
              className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
                {card.clientType}
              </p>
              <p className="mt-1 text-xs text-amber-700">
                {card.services}
              </p>
              <dl className="mt-3 space-y-2 text-sm text-slate-700">
                <div>
                  <dt className="font-semibold text-slate-900">
                    {language === 'en'
                      ? 'Challenge'
                      : language === 'zh-HK'
                      ? '客戶需求與挑戰'
                      : '客户需求与挑战'}
                  </dt>
                  <dd className="mt-1 text-slate-600">
                    {card.challenge}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-slate-900">
                    {language === 'en'
                      ? 'Our approach'
                      : language === 'zh-HK'
                      ? '服務方案'
                      : '服务方案'}
                  </dt>
                  <dd className="mt-1 text-slate-600">
                    {card.solution}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-slate-900">
                    {language === 'en'
                      ? 'Result'
                      : language === 'zh-HK'
                      ? '成效'
                      : '成效'}
                  </dt>
                  <dd className="mt-1 text-slate-600">
                    {card.result}
                  </dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
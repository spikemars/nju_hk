/**
 * @file AdvantagesSection.tsx
 * @description About section combining formal company introduction and core advantages.
 */

import React from 'react'
import { Network, ShieldCheck, RefreshCcw, Layers3 } from 'lucide-react'
import { SectionHeader } from '../../components/common/SectionHeader'
import { useLanguage, type Language } from '../../i18n/LanguageContext'

/** Single advantage item definition. */
interface AdvantageItem {
  /** Icon component. */
  icon: React.ReactNode
  /** Title text. */
  title: string
  /** Short description. */
  description: string
}

/** Localized introduction copy. */
const INTRO_COPY: Record<Language, { paragraphs: string[] }> = {
  'zh-CN': {
    paragraphs: [
      '南大信息与服务（香港）有限公司，由前纪律部队及公务员背景的南京大学校友菁英团队于 2024 年秋在香港九龙创立。公司依托得天独厚的校友圈层与创办人独特背景资源，为各方有志之士在大湾区开办实业与商业项目孵化提供个性化、全方位服务。',
      '顶以南大之名，时刻铭记“诚朴雄伟”以立身于东方之珠；融会“嚼得菜根，做得大事”与“能打胜仗，作风优良”之教诲，助力校友、战友驰骋商海，革新创富。',
    ],
  },
  'zh-HK': {
    paragraphs: [
      '南大信息與服務（香港）有限公司，由前紀律部隊及公務員背景的南京大學校友菁英團隊於 2024 年秋於香港九龍創建。公司依託得天獨厚的校友圈層與創辦人獨特背景資源，為各方有志之士在大灣區開辦實業與商業項目孵化提供個性化、全方位服務。',
      '頂以南大之名，時刻銘記「誠樸雄偉」以立身於東方之珠；融會「嚼得菜根，做得大事」與「能打勝仗，作風優良」之教誨，助力校友、戰友馳騁商海，革新創富。',
    ],
  },
  en: {
    paragraphs: [
      'Nanda Information &amp; Services (Hong Kong) Limited was founded in Kowloon, Hong Kong in autumn 2024 by a team of distinguished Nanjing University alumni with backgrounds in the disciplined services and the civil service. Leveraging a unique alumni network and the founders’ institutional experience, the company provides tailored, end-to-end support for entrepreneurs who wish to establish real-economy businesses and incubate commercial projects in the Greater Bay Area.',
      'Carrying the name of Nanjing University, we are guided by its motto “Honesty, Simplicity and Magnificence”. Inspired by the spirit of “enduring hardship to accomplish great undertakings” and “winning battles with excellent conduct”, we help alumni and comrades-in-arms navigate the business world and create innovative value.',
    ],
  },
}

/**
 * Returns localized advantage items.
 */
const getAdvantages = (language: Language): AdvantageItem[] => {
  if (language === 'en') {
    return [
      {
        icon: <Network className="h-5 w-5" aria-hidden="true" />,
        title: 'Network &amp; Trust',
        description:
          'Deep alumni and professional networks across the Greater Bay Area provide a natural foundation of trust and collaboration for projects.',
      },
      {
        icon: <ShieldCheck className="h-5 w-5" aria-hidden="true" />,
        title: 'Practical Experience',
        description:
          'Hands-on experience in cross-border implementation and policy execution helps clients reduce trial-and-error costs.',
      },
      {
        icon: <RefreshCcw className="h-5 w-5" aria-hidden="true" />,
        title: 'End-to-end Services',
        description:
          'We cover the full lifecycle from early-stage assessment and route design to setup execution and ongoing operational support.',
      },
      {
        icon: <Layers3 className="h-5 w-5" aria-hidden="true" />,
        title: 'Resource Integration',
        description:
          'We connect government bodies, industrial parks, professional service firms and investors to build a multi-layered support system.',
      },
    ]
  }

  if (language === 'zh-HK') {
    return [
      {
        icon: <Network className="h-5 w-5" aria-hidden="true" />,
        title: '網絡與信任',
        description:
          '深耕校友、戰友及大灣區產業網絡，以真實長期關係為基礎，為項目建立天然的信任背書與合作入口。',
      },
      {
        icon: <ShieldCheck className="h-5 w-5" aria-hidden="true" />,
        title: '實務經驗',
        description:
          '團隊具備跨境實務操作與政策落地一手經驗，理解制度差異背後的邏輯，協助企業降低試錯成本。',
      },
      {
        icon: <RefreshCcw className="h-5 w-5" aria-hidden="true" />,
        title: '全週期服務',
        description:
          '從前期研判、路徑設計，到設立執行與落地後的持續運營支援，覆蓋創業發展關鍵節點。',
      },
      {
        icon: <Layers3 className="h-5 w-5" aria-hidden="true" />,
        title: '資源整合',
        description:
          '有效連結政府部門、產業園區、專業服務機構與投資方，協助項目構建多層次支持體系。',
      },
    ]
  }

  return [
    {
      icon: <Network className="h-5 w-5" aria-hidden="true" />,
      title: '网络与信任',
      description:
        '深耕校友、战友及大湾区产业网络，以真实长期关系为基础，为项目建立天然的信任背书与合作入口。',
    },
    {
      icon: <ShieldCheck className="h-5 w-5" aria-hidden="true" />,
      title: '实务经验',
      description:
        '团队具备跨境实务操作与政策落地一手经验，理解制度差异背后的逻辑，帮助企业降低试错成本。',
    },
    {
      icon: <RefreshCcw className="h-5 w-5" aria-hidden="true" />,
      title: '全周期服务',
      description:
        '从前期研判、路径设计，到设立执行与落地后的持续运营支持，覆盖创业发展的关键节点。',
    },
    {
      icon: <Layers3 className="h-5 w-5" aria-hidden="true" />,
      title: '资源整合',
      description:
        '有效链接政府部门、产业园区、专业服务机构与投资方，帮助项目构建多层次的支持体系。',
    },
  ]
}

/**
 * @description About section with company introduction and core advantages.
 */
export const AdvantagesSection: React.FC = () => {
  const { language } = useLanguage()
  const intro = INTRO_COPY[language]
  const advantages = getAdvantages(language)

  const sectionTitle =
    language === 'en'
      ? 'About Us'
      : language === 'zh-HK'
      ? '關於我們'
      : '关于我们'
  const sectionSubtitle =
    language === 'en'
      ? 'Founded by Nanjing University alumni in Hong Kong, we provide personalised, end-to-end services for entrepreneurs in the Greater Bay Area.'
      : language === 'zh-HK'
      ? '紮根香港、面向大灣區，以制度實務經驗與校友網絡為底盤，陪伴客戶完成從戰略構想到具體落地執行的每一步。'
      : '扎根香港、面向大湾区，以制度实务经验与校友网络为底盘，陪伴客户完成从战略构想到具体落地执行的每一步。'
  const valuesTitle =
    language === 'en'
      ? 'Our strengths'
      : language === 'zh-HK'
      ? '我們的獨特價值'
      : '我们的独特价值'

  return (
    <section
      id="about"
      className="border-b border-slate-200 bg-white"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeader
          eyebrow="ABOUT"
          title={sectionTitle}
          subtitle={sectionSubtitle}
        />

        <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <div className="space-y-4 text-sm leading-relaxed text-slate-700">
            {intro.paragraphs.map((text) => (
              <p key={text.substring(0, 20)}>{text}</p>
            ))}
          </div>
          <div className="rounded-3xl border border-slate-200 bg-slate-50/80 p-5 text-sm text-slate-700">
            <p className="font-semibold text-slate-900">
              {language === 'en'
                ? 'Two core business segments'
                : language === 'zh-HK'
                ? '兩大核心業務板塊'
                : '两大核心业务板块'}
            </p>
            <ul className="mt-3 list-disc space-y-1 pl-5">
              <li>
                {language === 'en'
                  ? 'Industrial establishment'
                  : language === 'zh-HK'
                  ? '開辦實業'
                  : '开办实业'}
              </li>
              <li>
                {language === 'en'
                  ? 'Business project incubation'
                  : language === 'zh-HK'
                  ? '商業項目孵化'
                  : '商业项目孵化'}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4">
          <h3 className="text-sm font-semibold text-slate-900">
            {valuesTitle}
          </h3>
          <div className="grid gap-6 md:grid-cols-2">
            {advantages.map((item) => (
              <div
                key={item.title}
                className="flex gap-4 rounded-3xl border border-slate-200 bg-slate-50/60 p-5"
              >
                <div className="mt-1 flex h-9 w-9 items-center justify-center rounded-2xl bg-slate-900 text-white">
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-900">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-sm text-slate-600">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

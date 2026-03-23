/**
 * @file ServicesSection.tsx
 * @description Overview section for the two core service pillars: industrial setup and project incubation.
 */

import React from 'react'
import { Briefcase, Rocket } from 'lucide-react'
import { SectionHeader } from '../../components/common/SectionHeader'
import { useLanguage, type Language } from '../../i18n/LanguageContext'

/**
 * Service pillar card props.
 */
interface ServicePillarCardProps {
  /** Icon element. */
  icon: React.ReactNode
  /** Title of the pillar. */
  title: string
  /** Short description of the pillar. */
  description: string
  /** Link target anchor. */
  href: string
}

/**
 * @description Card representing a major service pillar.
 */
const ServicePillarCard: React.FC<ServicePillarCardProps> = ({
  icon,
  title,
  description,
  href,
}) => {
  return (
    <a
      href={href}
      className="group flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-slate-300 hover:shadow-md"
    >
      <div className="flex items-start gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-900 text-white">
          {icon}
        </div>
        <div>
          <h3 className="text-base font-semibold text-slate-900">
            {title}
          </h3>
          <p className="mt-2 text-sm text-slate-600">
            {description}
          </p>
        </div>
      </div>
      <span className="mt-4 inline-flex items-center text-sm font-medium text-amber-700 group-hover:text-amber-800">
        →
      </span>
    </a>
  )
}

/**
 * Single detailed service item.
 */
interface DetailedServiceItem {
  /** Title text. */
  title: string
  /** Description text. */
  description: string
}

/**
 * Returns localized copy for the section.
 */
const getSectionCopy = (
  language: Language,
): {
  title: string
  subtitle: string
  industrialTitle: string
  incubationTitle: string
  industrialIntro: string
  incubationIntro: string
  industrialItems: DetailedServiceItem[]
  incubationItems: DetailedServiceItem[]
  cardIndustrialDescription: string
  cardIncubationDescription: string
} => {
  if (language === 'en') {
    return {
      title: 'Our Services',
      subtitle:
        'We structure our offerings into two core segments to support your development in Hong Kong and the Greater Bay Area.',
      industrialTitle: 'Industrial establishment',
      incubationTitle: 'Business project incubation',
      industrialIntro:
        'We provide a one-stop solution for setting up and operating commercial entities in Hong Kong and the GBA.',
      incubationIntro:
        'For projects at different stages, we design incubation and landing paths between Mainland China and overseas destinations.',
      industrialItems: [
        {
          title: 'Preliminary services',
          description:
            'Notarisation, qualification recognition and other prerequisite services for cross-border operations.',
        },
        {
          title: 'Establishment of commercial entities',
          description:
            'End-to-end support for company incorporation and related corporate structuring.',
        },
        {
          title: 'Management and operation',
          description:
            'Ongoing governance and operational support for commercial entities in Hong Kong and the GBA.',
        },
        {
          title: 'Domestic and overseas expansion',
          description:
            'Support for expanding existing entities to new markets within Mainland China and overseas.',
        },
        {
          title: 'Liquidation and closure',
          description:
            'Planning and execution of compliant liquidation and orderly closure of entities.',
        },
        {
          title: 'Other related services',
          description:
            'Including compliant overseas identity planning and relocation/education arrangements for spouses and family members.',
        },
      ],
      incubationItems: [
        {
          title: 'Mainland projects “going global”',
          description:
            'Pre-investment business environment analysis, fundraising preparation and project initiation support.',
        },
        {
          title: 'Landing and implementation',
          description:
            'On-the-ground support for project landing, including coordination with local partners.',
        },
        {
          title: 'Ongoing review and adjustment',
          description:
            'Periodic project review, optimisation of execution and timely adjustment of strategies.',
        },
        {
          title: 'Termination and liquidation',
          description:
            'Assistance with orderly project exit and liquidation when objectives are fulfilled.',
        },
        {
          title: 'Legal and financial support',
          description:
            'Co-ordination of supporting legal, tax and financial advisory services.',
        },
        {
          title: 'Overseas projects entering Mainland China',
          description:
            'City and location screening, government liaison and securing relevant preferential policies.',
        },
        {
          title: 'Political-risk and policy analysis',
          description:
            'Periodic review of the policy environment including political factors where relevant.',
        },
        {
          title: 'Party-building related services',
          description:
            'Where appropriate, connection to partners that provide Party-building related compliance services.',
        },
      ],
      cardIndustrialDescription:
        'One-stop practical support for establishing and operating commercial entities in Hong Kong and the GBA.',
      cardIncubationDescription:
        'Structured incubation for quality projects, from location selection and resource matching to long-term growth.',
    }
  }

  if (language === 'zh-HK') {
    return {
      title: '我們的服務',
      subtitle:
        '圍繞赴港及大灣區發展的實際需求，我們將服務劃分為兩大板塊，覆蓋從設立到運營與孵化。',
      industrialTitle: '開辦實業',
      incubationTitle: '商業項目孵化',
      industrialIntro:
        '為計劃在香港及大灣區開辦或經營實體的客戶，提供一站式設立與運營支援。',
      incubationIntro:
        '面向不同階段的項目，設計中國大陸與境外之間的孵化與落地路徑。',
      industrialItems: [
        {
          title: '前置業務',
          description:
            '包括公證服務、資歷對等互認服務等，協助掃清跨境落地的前置門檻。',
        },
        {
          title: '開辦商業實體',
          description:
            '協助設立香港及大灣區商業實體，涵蓋註冊、結構設計及相關配套。',
        },
        {
          title: '管理與經營商業實體',
          description:
            '就實體的日常管理與營運提供持續顧問與支援服務。',
        },
        {
          title: '既有實體之海內外拓展',
          description:
            '支援已成立實體向中國境內其他城市或海外市場拓展佈局。',
        },
        {
          title: '清算與結業',
          description:
            '協助規劃及實施商業實體的清算、結業與善後安排。',
        },
        {
          title: '其他相關業務',
          description:
            '例如合法海外身份配置、配偶安置與家屬教育安置等延伸服務。',
        },
      ],
      incubationItems: [
        {
          title: '中國大陸項目「出海」',
          description:
            '立項前營商要素分析、資金籌備與立項支援，協助項目完成啟動。',
        },
        {
          title: '項目落地與實施',
          description:
            '協同目的地合作方推進項目落地，處理實務操作細節。',
        },
        {
          title: '週期性檢討與調整',
          description:
            '針對運行情況定期檢討，適時優化結構與執行策略。',
        },
        {
          title: '項目終結與清算',
          description:
            '在項目完成或需退出時，協助有序終結與清算安排。',
        },
        {
          title: '法務與財務配套',
          description:
            '統籌項目所需的法律、稅務及財務等專業服務機構。',
        },
        {
          title: '境外項目進入中國大陸',
          description:
            '協助目的地篩選、政府關係接洽與落實相關優惠政策。',
        },
        {
          title: '政治與政策風險分析',
          description:
            '就項目的中長期推進提供含政治因素在內的政策研判。',
        },
        {
          title: '黨務相關配套',
          description:
            '在適用情況下，協助銜接與黨務相關的合規服務資源。',
        },
      ],
      cardIndustrialDescription:
        '為在香港及大灣區設立與經營實體提供一站式實務支援。',
      cardIncubationDescription:
        '為優質項目設計從城市選址、資源對接到成長孵化的完整路徑。',
    }
  }

  return {
    title: '我们的专业服务',
    subtitle:
      '围绕赴港及大湾区发展的实际需求，我们将服务划分为两大板块，覆盖从设立到运营与孵化。',
    industrialTitle: '开办实业',
    incubationTitle: '商业项目孵化',
    industrialIntro:
      '为计划在香港及大湾区开办或经营实体的客户，提供一站式设立与运营支持。',
    incubationIntro:
      '面向不同阶段的项目，设计中国大陆与境外之间的孵化与落地路径。',
    industrialItems: [
      {
        title: '前置业务',
        description:
          '包括公证服务、资历对等互认服务等，协助扫清跨境落地的前置门槛。',
      },
      {
        title: '开办商业实体',
        description:
          '协助设立香港及大湾区商业实体，涵盖注册、结构设计及相关配套。',
      },
      {
        title: '管理与经营商业实体',
        description:
          '就实体的日常管理与运营提供持续顾问与支持服务。',
      },
      {
        title: '既有实体之海内外拓展',
        description:
          '支持已成立实体向中国境内其他城市或海外市场拓展布局。',
      },
      {
        title: '清算与结业',
        description:
          '协助规划及实施商业实体的清算、结业与善后安排。',
      },
      {
        title: '其他相关业务',
        description:
          '例如合法海外身份配置、配偶安置与家属教育安置等延伸服务。',
      },
    ],
    incubationItems: [
      {
        title: '中国大陆项目“出海”',
        description:
          '立项前营商要素分析、资金筹备与立项支持，协助项目完成启动。',
      },
      {
        title: '项目落地与实施',
        description:
          '协同目的地合作方推进项目落地，处理实务操作细节。',
      },
      {
        title: '周期性检讨与调整',
        description:
          '针对运行情况定期检讨，适时优化结构与执行策略。',
      },
      {
        title: '项目终结与清算',
        description:
          '在项目完成或需退出时，协助有序终结与清算安排。',
      },
      {
        title: '法务与财务配套',
        description:
          '统筹项目所需的法律、税务及财务等专业服务机构。',
      },
      {
        title: '境外项目进入中国大陆',
        description:
          '协助目的地筛选、政府关系接洽与落实相关优惠政策。',
      },
      {
        title: '政治与政策风险分析',
        description:
          '就项目的中长期推进提供含政治因素在内的政策研判。',
      },
      {
        title: '党务相关配套',
        description:
          '在适用情况下，协助衔接与党务相关的合规服务资源。',
      },
    ],
    cardIndustrialDescription:
      '为在香港及大湾区设立与经营实体提供一站式实务支持。',
    cardIncubationDescription:
      '为优质项目设计从城市选址、资源对接到成长孵化的完整路径。',
  }
}

/**
 * @description Section summarizing the main professional service categories and listing detailed items.
 */
export const ServicesSection: React.FC = () => {
  const { language } = useLanguage()
  const copy = getSectionCopy(language)

  return (
    <section
      id="services"
      className="border-b border-slate-200 bg-slate-50/60"
      aria-labelledby="services-heading"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeader
          eyebrow="SERVICES"
          title={copy.title}
          subtitle={copy.subtitle}
        />

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <ServicePillarCard
            icon={<Briefcase className="h-5 w-5" aria-hidden="true" />}
            title={copy.industrialTitle}
            description={copy.cardIndustrialDescription}
            href="#services-industrial"
          />
          <ServicePillarCard
            icon={<Rocket className="h-5 w-5" aria-hidden="true" />}
            title={copy.incubationTitle}
            description={copy.cardIncubationDescription}
            href="#services-incubation"
          />
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          <section id="services-industrial">
            <h3 className="text-sm font-semibold text-slate-900">
              {copy.industrialTitle}
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              {copy.industrialIntro}
            </p>
            <div className="mt-4 grid gap-3">
              {copy.industrialItems.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm"
                >
                  <p className="font-semibold text-slate-900">
                    {item.title}
                  </p>
                  <p className="mt-1 text-slate-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section id="services-incubation">
            <h3 className="text-sm font-semibold text-slate-900">
              {copy.incubationTitle}
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              {copy.incubationIntro}
            </p>
            <div className="mt-4 grid gap-3">
              {copy.incubationItems.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm"
                >
                  <p className="font-semibold text-slate-900">
                    {item.title}
                  </p>
                  <p className="mt-1 text-slate-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </section>
  )
}
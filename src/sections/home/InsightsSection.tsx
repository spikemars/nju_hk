/**
 * @file InsightsSection.tsx
 * @description Section showing a grid of insight/news cards related to GBA and cross-border entrepreneurship.
 */

import React from 'react'
import { SectionHeader } from '../../components/common/SectionHeader'
import { useLanguage, type Language } from '../../i18n/LanguageContext'

/**
 * Single insight item definition.
 */
interface InsightItem {
  /** Category badge text. */
  category: string
  /** Title of the insight. */
  title: string
  /** Short description or excerpt. */
  excerpt: string
}

/**
 * Returns localized insight placeholders.
 */
const getInsights = (
  language: Language,
): { title: string; subtitle: string; items: InsightItem[] } => {
  if (language === 'en') {
    return {
      title: 'Resources &amp; Insights',
      subtitle:
        'Policy analysis, city insights and practical guidance to help you understand the entrepreneurial landscape in Hong Kong and the Greater Bay Area.',
      items: [
        {
          category: 'Policy Watch',
          title: 'Key points of recent GBA cross-border business policies',
          excerpt:
            'From company setup and taxation to talent mobility, we summarise key policy changes and their practical impact on start-ups.',
        },
        {
          category: 'City Insights',
          title: 'How to choose the right GBA city for your project',
          excerpt:
            'Comparing institutional advantages and resource focus of Hong Kong and major GBA cities based on industry and team profile.',
        },
        {
          category: 'Practical Experience',
          title: 'What to watch out for in cross-border banking and compliance',
          excerpt:
            'Drawing on real cases to highlight common issues in account opening, compliance and capital management.',
        },
      ],
    }
  }

  if (language === 'zh-HK') {
    return {
      title: '資源與洞察',
      subtitle:
        '透過政策解讀、城市觀察與實務分享，協助您更全面地理解香港與粵港澳大灣區的創業環境。',
      items: [
        {
          category: '政策觀察',
          title: '粵港澳大灣區最新跨境營商政策要點速覽',
          excerpt:
            '從公司設立、稅務安排到人才流動，梳理近期與創業團隊高度相關的政策變化與實務影響。',
        },
        {
          category: '城市洞察',
          title: '如何為項目選擇最合適的大灣區落地城市？',
          excerpt:
            '結合行業屬性、目標市場與團隊結構，對比香港與灣區主要城市的制度優勢與資源側重點。',
        },
        {
          category: '實務經驗',
          title: '跨境銀行開戶與合規營運的關鍵注意事項',
          excerpt:
            '以真實案例為基礎，總結企業在開戶、合規與資金流動管理中的常見問題與實務建議。',
        },
      ],
    }
  }

  return {
    title: '资源与洞察',
    subtitle:
      '通过政策解读、城市观察与实务分享，帮助您更全面地理解香港与粤港澳大湾区的创业环境。',
    items: [
      {
        category: '政策观察',
        title: '粤港澳大湾区最新跨境营商政策要点速览',
        excerpt:
          '从公司设立、税务安排到人才流动，梳理近期与创业团队高度相关的政策变化与实务影响。',
      },
      {
        category: '城市洞察',
        title: '如何为项目选择最合适的大湾区落地城市？',
        excerpt:
          '结合行业属性、目标市场与团队结构，对比香港与湾区主要城市的制度优势与资源侧重点。',
      },
      {
        category: '实务经验',
        title: '跨境银行开户与合规运营的关键注意事项',
        excerpt:
          '以真实案例为基础，总结企业在开户、合规与资金流动管理中的常见问题与实践建议。',
      },
    ],
  }
}

/**
 * @description Preview area for latest resources and insights.
 */
export const InsightsSection: React.FC = () => {
  const { language } = useLanguage()
  const { title, subtitle, items } = getInsights(language)

  return (
    <section
      id="insights"
      className="border-b border-slate-200 bg-white"
      aria-labelledby="insights-heading"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeader
          eyebrow="INSIGHTS"
          title={title}
          subtitle={subtitle}
        />

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {items.map((item) => (
            <article
              key={item.title}
              className="flex h-full flex-col rounded-3xl border border-slate-200 bg-slate-50/60 p-5 transition hover:border-slate-300 hover:bg-slate-50"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                {item.category}
              </p>
              <h3 className="mt-2 text-sm font-semibold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                {item.excerpt}
              </p>
              <span className="mt-3 inline-flex text-xs font-medium text-amber-700">
                {language === 'en'
                  ? 'In-depth articles coming soon'
                  : language === 'zh-HK'
                  ? '詳細解讀內容即將上線'
                  : '详细解读内容即将上线'}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
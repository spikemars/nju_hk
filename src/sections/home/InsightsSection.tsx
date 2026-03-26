import React from 'react'
import { useLanguage, type Language } from '../../i18n/LanguageContext'
import { useReveal } from '../../hooks/use-reveal'

interface InsightItem {
  category: string
  title: string
  excerpt: string
}

const COPY: Record<Language, {
  label: string
  headline: string
  items: InsightItem[]
  soon: string
}> = {
  'zh-CN': {
    label: 'INSIGHTS',
    headline: '资源与洞察',
    soon: '详细解读即将上线',
    items: [
      {
        category: '政策观察',
        title: '粤港澳大湾区最新跨境营商政策要点速览',
        excerpt: '从公司设立、税务安排到人才流动，梳理近期与创业团队高度相关的政策变化。',
      },
      {
        category: '城市洞察',
        title: '如何为项目选择最合适的大湾区落地城市',
        excerpt: '结合行业属性与团队结构，对比香港与湾区主要城市的制度优势与资源侧重。',
      },
      {
        category: '实务经验',
        title: '跨境银行开户与合规运营的关键注意事项',
        excerpt: '以真实案例为基础，总结企业在开户、合规与资金流动管理中的常见问题。',
      },
    ],
  },
  'zh-HK': {
    label: 'INSIGHTS',
    headline: '資源與洞察',
    soon: '詳細解讀即將上線',
    items: [
      {
        category: '政策觀察',
        title: '粵港澳大灣區最新跨境營商政策要點速覽',
        excerpt: '從公司設立、稅務安排到人才流動，梳理近期與創業團隊高度相關的政策變化。',
      },
      {
        category: '城市洞察',
        title: '如何為項目選擇最合適的大灣區落地城市',
        excerpt: '結合行業屬性與團隊結構，對比香港與灣區主要城市的制度優勢與資源側重。',
      },
      {
        category: '實務經驗',
        title: '跨境銀行開戶與合規運營的關鍵注意事項',
        excerpt: '以真實案例為基礎，總結企業在開戶、合規與資金流動管理中的常見問題。',
      },
    ],
  },
  en: {
    label: 'INSIGHTS',
    headline: 'Resources & Insights',
    soon: 'In-depth articles coming soon',
    items: [
      {
        category: 'Policy Watch',
        title: 'Key points of recent GBA cross-border business policies',
        excerpt: 'From company setup and taxation to talent mobility, summarising key policy changes and their practical impact.',
      },
      {
        category: 'City Insights',
        title: 'How to choose the right GBA city for your project',
        excerpt: 'Comparing institutional advantages and resource focus of Hong Kong and major GBA cities.',
      },
      {
        category: 'Practical Experience',
        title: 'What to watch out for in cross-border banking and compliance',
        excerpt: 'Drawing on real cases to highlight common issues in account opening, compliance, and capital management.',
      },
    ],
  },
}

export const InsightsSection: React.FC = () => {
  const { language } = useLanguage()
  const c = COPY[language]
  const { ref, visible } = useReveal()

  return (
    <section
      id="insights"
      aria-labelledby="insights-heading"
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
            id="insights-heading"
            style={{
              fontSize: 'var(--type-display)',
              fontWeight: 700,
              color: 'var(--ink-primary)',
              lineHeight: 1.0,
              letterSpacing: '-0.02em',
              marginBottom: 64,
            }}
          >
            {c.headline}
          </h2>
        </div>

        {/* Rows — newspaper index style */}
        {c.items.map((item, i) => (
          <InsightRow key={item.title} item={item} visible={visible} delay={i + 1} />
        ))}
        <div style={{ height: 1, background: 'var(--border-light)' }} />

        {/* Coming soon indicator */}
        <div style={{
          marginTop: 28,
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: 'var(--type-label)',
          color: 'var(--ink-quaternary)',
          letterSpacing: '0.1em',
        }}>
          — {c.soon}
        </div>
      </div>
    </section>
  )
}

const InsightRow: React.FC<{ item: InsightItem; visible: boolean; delay: number }> = ({ item, visible, delay }) => {
  const [hovered, setHovered] = React.useState(false)

  return (
    <div
      className={`reveal${visible ? ` visible delay-${delay}` : ''}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderTop: '1px solid var(--border-light)',
        padding: '32px 0',
        display: 'grid',
        gridTemplateColumns: '140px 1fr',
        gap: 40,
        alignItems: 'start',
      }}
    >
      {/* Category */}
      <div style={{
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: 'var(--type-label)',
        color: 'var(--ink-tertiary)',
        letterSpacing: '0.15em',
        textTransform: 'uppercase',
        paddingTop: 4,
      }}>
        {item.category}
      </div>

      {/* Title + excerpt */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr minmax(0, 300px)', gap: 40, alignItems: 'start' }}>
        <div style={{
          fontSize: 'var(--type-subtitle)',
          fontWeight: 600,
          color: hovered ? 'var(--accent)' : 'var(--ink-primary)',
          lineHeight: 1.3,
          letterSpacing: '-0.01em',
          transition: 'color 0.2s',
        }}>
          {item.title}
        </div>
        <p style={{
          fontSize: 'var(--type-body)',
          fontWeight: 400,
          color: 'var(--ink-tertiary)',
          lineHeight: 1.65,
          margin: 0,
        }}
          className="hidden md:block"
        >
          {item.excerpt}
        </p>
      </div>
    </div>
  )
}

export default InsightsSection

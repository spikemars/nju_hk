import React from 'react'
import { useLanguage, type Language } from '../../i18n/LanguageContext'
import { useReveal } from '../../hooks/use-reveal'

interface CaseItem {
  num: string
  clientType: string
  service: string
  challenge: string
  result: string
}

const COPY: Record<Language, {
  label: string
  headline: string
  items: CaseItem[]
}> = {
  'zh-CN': {
    label: 'CASES',
    headline: '成功案例',
    items: [
      {
        num: '01',
        clientType: '科技初创 · SaaS',
        service: '开办实业 + 项目孵化',
        challenge: '需要在香港快速设立运营主体，并对接大湾区试点场景。',
        result: '3 个月内完成设立并落地首批试点，获得后续融资意向。',
      },
      {
        num: '02',
        clientType: '制造业升级 · 家族企业',
        service: '开办实业',
        challenge: '希望利用香港平台进行国际采购与结算，缺乏跨境架构经验。',
        result: '在合规前提下降低综合运营成本约 15%。',
      },
    ],
  },
  'zh-HK': {
    label: 'CASES',
    headline: '成功案例',
    items: [
      {
        num: '01',
        clientType: '科技初創 · SaaS',
        service: '開辦實業 + 項目孵化',
        challenge: '需要在香港快速設立營運主體，並對接大灣區試點場景。',
        result: '3 個月內完成設立並落地首批試點，獲得後續融資意向。',
      },
      {
        num: '02',
        clientType: '製造業升級 · 家族企業',
        service: '開辦實業',
        challenge: '希望利用香港平台進行國際採購與結算，缺乏跨境架構經驗。',
        result: '在合規前提下降低綜合運營成本約 15%。',
      },
    ],
  },
  en: {
    label: 'CASES',
    headline: 'Case Highlights',
    items: [
      {
        num: '01',
        clientType: 'Tech Start-up · SaaS',
        service: 'Industrial establishment + Project incubation',
        challenge: 'Needed to quickly set up an operating entity in Hong Kong and access pilot scenarios in the GBA.',
        result: 'Completed setup and first batch of pilots within three months, paving the way for subsequent fundraising.',
      },
      {
        num: '02',
        clientType: 'Manufacturing Upgrade · Family Business',
        service: 'Industrial establishment',
        challenge: 'Sought to leverage a Hong Kong platform for international procurement and settlement.',
        result: 'Reduced overall operating costs by around 15% under a compliant framework.',
      },
    ],
  },
}

const ZONE_LABELS: Record<Language, { challenge: string; result: string }> = {
  'zh-CN': { challenge: '挑战', result: '成效' },
  'zh-HK': { challenge: '挑戰', result: '成效' },
  en:      { challenge: 'Challenge', result: 'Result' },
}

export const CasesSection: React.FC = () => {
  const { language } = useLanguage()
  const c = COPY[language]
  const zones = ZONE_LABELS[language]
  const { ref, visible } = useReveal()

  return (
    <section
      id="cases"
      aria-labelledby="cases-heading"
      style={{
        background: 'var(--bg-primary)',
        paddingTop: 'var(--section-gap)',
        paddingBottom: 'var(--section-gap)',
      }}
    >
      <div style={{ maxWidth: 'var(--content-max)', margin: '0 auto', padding: '0 var(--side-pad)' }}>
        <div className="section-label" style={{ marginBottom: 32 }}>{c.label}</div>

        <div ref={ref} className={`reveal${visible ? ' visible' : ''}`}>
          <h2
            id="cases-heading"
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

        {c.items.map((item, i) => (
          <div
            key={item.num}
            className={`reveal${visible ? ` visible delay-${i + 1}` : ''}`}
            style={{
              borderTop: '1px solid var(--border-light)',
              padding: '48px 0',
            }}
          >
            {/* Row ordinal + client type */}
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginBottom: 24 }}>
              <span style={{
                fontFamily: '"JetBrains Mono", monospace',
                fontSize: 'var(--type-label)',
                color: 'var(--ink-quaternary)',
                letterSpacing: '0.1em',
              }}>
                {item.num}
              </span>
              <span style={{
                fontFamily: '"JetBrains Mono", monospace',
                fontSize: 'var(--type-caption)',
                color: 'var(--ink-tertiary)',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}>
                {item.clientType}
              </span>
              <span style={{
                fontFamily: '"JetBrains Mono", monospace',
                fontSize: 'var(--type-label)',
                color: 'var(--ink-quaternary)',
                letterSpacing: '0.04em',
              }}>
                · {item.service}
              </span>
            </div>

            {/* Three-zone row: client | challenge | result */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 48,
            }}>
              {/* Challenge */}
              <div>
                <div style={{
                  fontFamily: '"JetBrains Mono", monospace',
                  fontSize: 'var(--type-label)',
                  color: 'var(--ink-tertiary)',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  marginBottom: 12,
                }}>
                  {zones.challenge}
                </div>
                <p style={{
                  fontSize: 'var(--type-body)',
                  fontWeight: 400,
                  color: 'var(--ink-secondary)',
                  lineHeight: 1.7,
                  margin: 0,
                }}>
                  {item.challenge}
                </p>
              </div>

              {/* Result */}
              <div>
                <div style={{
                  fontFamily: '"JetBrains Mono", monospace',
                  fontSize: 'var(--type-label)',
                  color: 'var(--ink-tertiary)',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  marginBottom: 12,
                }}>
                  {zones.result}
                </div>
                <p style={{
                  fontSize: 'var(--type-body)',
                  fontWeight: 600,
                  color: 'var(--ink-primary)',
                  lineHeight: 1.65,
                  margin: 0,
                }}>
                  {item.result}
                </p>
              </div>
            </div>
          </div>
        ))}
        {/* Bottom border */}
        <div style={{ height: 1, background: 'var(--border-light)' }} />
      </div>
    </section>
  )
}

export default CasesSection

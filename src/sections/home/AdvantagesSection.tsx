import React from 'react'
import { useLanguage, type Language } from '../../i18n/LanguageContext'
import { useReveal } from '../../hooks/use-reveal'

const INTRO: Record<Language, { p1: string; p2: string }> = {
  'zh-CN': {
    p1: '南大信息与服务（香港）有限公司，由前纪律部队及公务员背景的南京大学校友菁英团队于 2024 年秋在香港九龙创立。依托得天独厚的校友圈层与创办人独特背景资源，为各方有志之士在大湾区开办实业与商业项目孵化提供个性化、全方位服务。',
    p2: '顶以南大之名，时刻铭记「诚朴雄伟」以立身于东方之珠；融会「嚼得菜根，做得大事」与「能打胜仗，作风优良」之教诲，助力校友、战友驰骋商海，革新创富。',
  },
  'zh-HK': {
    p1: '南大信息與服務（香港）有限公司，由前紀律部隊及公務員背景的南京大學校友菁英團隊於 2024 年秋於香港九龍創建。依託得天獨厚的校友圈層與創辦人獨特背景資源，提供個性化、全方位服務。',
    p2: '頂以南大之名，時刻銘記「誠樸雄偉」以立身於東方之珠；融會「嚼得菜根，做得大事」與「能打勝仗，作風優良」之教誨，助力校友、戰友馳騁商海，革新創富。',
  },
  en: {
    p1: 'Nanda Information & Services (Hong Kong) Limited was founded in Kowloon, Hong Kong in autumn 2024 by a team of distinguished Nanjing University alumni with backgrounds in the disciplined services and the civil service.',
    p2: "Carrying the name of Nanjing University, we are guided by its motto 'Honesty, Simplicity and Magnificence'. Inspired by the spirit of enduring hardship to accomplish great undertakings.",
  },
}

const ADVANTAGES: Record<Language, Array<{ title: string; desc: string }>> = {
  'zh-CN': [
    { title: '网络与信任', desc: '深耕校友、战友及大湾区产业网络，以真实长期关系为基础，建立天然信任背书。' },
    { title: '实务经验',   desc: '具备跨境实务操作与政策落地一手经验，帮助企业降低试错成本。' },
    { title: '全周期服务', desc: '从前期研判、路径设计，到设立执行与落地后的持续运营支持。' },
    { title: '资源整合',   desc: '有效链接政府部门、产业园区、专业服务机构与投资方。' },
  ],
  'zh-HK': [
    { title: '網絡與信任', desc: '深耕校友、戰友及大灣區產業網絡，以真實長期關係為基礎，建立天然信任背書。' },
    { title: '實務經驗',   desc: '具備跨境實務操作與政策落地一手經驗，協助企業降低試錯成本。' },
    { title: '全週期服務', desc: '從前期研判、路徑設計，到設立執行與落地後的持續運營支援。' },
    { title: '資源整合',   desc: '有效連結政府部門、產業園區、專業服務機構與投資方。' },
  ],
  en: [
    { title: 'Network & Trust',     desc: 'Deep alumni and professional networks across the GBA, built on genuine long-term relationships.' },
    { title: 'Practical Experience', desc: 'Hands-on cross-border implementation and policy execution — reducing trial-and-error costs.' },
    { title: 'End-to-end Service',   desc: 'Full lifecycle coverage from early assessment and route design to setup execution and ongoing support.' },
    { title: 'Resource Integration', desc: 'Connecting government bodies, industrial parks, professional service firms, and investors.' },
  ],
}

const LABELS: Record<Language, { aboutLabel: string; whyLabel: string; whyHeadline: string }> = {
  'zh-CN': { aboutLabel: 'ABOUT', whyLabel: 'WHY NJU.HK', whyHeadline: '为什么选择我们' },
  'zh-HK': { aboutLabel: 'ABOUT', whyLabel: 'WHY NJU.HK', whyHeadline: '為什麼選擇我們' },
  en:      { aboutLabel: 'ABOUT', whyLabel: 'WHY NJU.HK', whyHeadline: 'Why Choose Us' },
}

const ORDINALS = ['01', '02', '03', '04']

export const AdvantagesSection: React.FC = () => {
  const { language } = useLanguage()
  const intro = INTRO[language]
  const advantages = ADVANTAGES[language]
  const labels = LABELS[language]

  const { ref: introRef, visible: introVisible } = useReveal()
  const { ref: whyRef, visible: whyVisible } = useReveal()

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      style={{
        background: 'var(--bg-primary)',
        paddingTop: 'var(--section-gap)',
        paddingBottom: 'var(--section-gap)',
      }}
    >
      <div style={{ maxWidth: 'var(--content-max)', margin: '0 auto', padding: '0 var(--side-pad)' }}>

        {/* Block A — About intro */}
        <div className="section-label" style={{ marginBottom: 32 }}>{labels.aboutLabel}</div>
        <div ref={introRef} className={`reveal${introVisible ? ' visible' : ''}`}>
          <h2
            id="about-heading"
            style={{
              fontSize: 'var(--type-display)',
              fontWeight: 700,
              color: 'var(--ink-primary)',
              lineHeight: 1.0,
              letterSpacing: '-0.02em',
              marginBottom: 40,
            }}
          >
            {language === 'en' ? 'About Us' : language === 'zh-HK' ? '關於我們' : '关于我们'}
          </h2>
          <p style={{
            fontSize: 'var(--type-body)',
            fontWeight: 400,
            color: 'var(--ink-secondary)',
            lineHeight: 1.75,
            maxWidth: 'var(--body-max)',
            marginBottom: 28,
          }}>
            {intro.p1}
          </p>
          <p style={{
            fontSize: 'var(--type-caption)',
            fontWeight: 400,
            color: 'var(--ink-tertiary)',
            lineHeight: 1.8,
            maxWidth: 'var(--body-max)',
            letterSpacing: '0.01em',
          }}>
            {intro.p2}
          </p>
        </div>

        {/* Divider */}
        <div style={{
          marginTop: 'var(--section-gap)',
          marginBottom: 80,
          height: 1,
          background: 'var(--border-light)',
        }} />

        {/* Block B — Why us */}
        <div className="section-label" style={{ marginBottom: 32 }}>{labels.whyLabel}</div>
        <div ref={whyRef}>
          <h3 style={{
            fontSize: 'var(--type-display)',
            fontWeight: 700,
            color: 'var(--ink-primary)',
            lineHeight: 1.0,
            letterSpacing: '-0.02em',
            marginBottom: 64,
          }}>
            {labels.whyHeadline}
          </h3>

          {advantages.map((item, i) => (
            <div
              key={item.title}
              className={`reveal${whyVisible ? ` visible delay-${i + 1}` : ''}`}
              style={{
                display: 'grid',
                gridTemplateColumns: '120px 1fr',
                gap: 48,
                alignItems: 'baseline',
                padding: '60px 0',
                borderTop: '1px solid var(--border-light)',
              }}
            >
              {/* Ordinal */}
              <div style={{
                fontFamily: '"JetBrains Mono", monospace',
                fontSize: 'var(--type-display)',
                fontWeight: 200,
                color: 'var(--ink-quaternary)',
                lineHeight: 1,
                letterSpacing: '-0.02em',
              }}>
                {ORDINALS[i]}
              </div>

              {/* Content */}
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 32, flexWrap: 'wrap' }}>
                <span style={{
                  fontSize: 'var(--type-title)',
                  fontWeight: 600,
                  color: 'var(--ink-primary)',
                  letterSpacing: '-0.01em',
                  flexShrink: 0,
                }}>
                  {item.title}
                </span>
                <span style={{
                  fontSize: 'var(--type-body)',
                  fontWeight: 400,
                  color: 'var(--ink-secondary)',
                  lineHeight: 1.65,
                  maxWidth: 560,
                }}>
                  {item.desc}
                </span>
              </div>
            </div>
          ))}
          {/* Bottom border for last row */}
          <div style={{ height: 1, background: 'var(--border-light)' }} />
        </div>
      </div>
    </section>
  )
}

export default AdvantagesSection

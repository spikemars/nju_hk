# Editorial Redesign — Design Spec
**Project:** 南大信息与服务（香港）有限公司 · nju.hk
**Date:** 2026-03-26
**Direction:** Apple-meets-editorial-cartography. Warm paper, ink, zero decoration.

---

## 1. Guiding Principles

1. **Type is the design.** Every layout decision starts from typography. No section relies on decoration, imagery, or color fills to communicate.
2. **Monospace is a label tool, not a body typeface.** Monospace appears only for: section labels, coordinates, ordinal numbers (01/02), tags, and micro-data. Never in body copy, headings, or narrative paragraphs.
3. **Accent is precious.** Dark goldenrod (`#B8860B`) appears only in: text links, hover/focus states, and the CTA text link. Never as a repeated decorative color or background. 90–95% of the page is warm neutrals and ink.
4. **Asymmetry over balance.** Left-weighted compositions, deliberate negative space on the right, editorial tension between sections. Not SaaS-symmetric.
5. **No card logic.** Zero card-based patterns across every section. Cases, insights, services, and about all use rows, dividers, columns, and typographic grouping.
6. **Motion is nearly invisible.** Smooth, under 0.8s, purposeful. No parallax, no floating, no theatrical choreography.
7. **Copy is minimal.** If text can be cut in half, cut it.
8. **Nothing from the old site.** No visual, structural, or aesthetic carry-over from the dark terminal design.

---

## 2. Design Tokens (`src/styles/tokens.css`)

### Color
```css
--bg-primary:    #FAFAF8;   /* warm white — base */
--bg-secondary:  #F5F3EF;   /* warm cream — alt sections */
--bg-elevated:   #FFFFFF;   /* pure white — floating surfaces */

--ink-primary:   #1D1D1F;   /* Apple near-black */
--ink-secondary: #424245;
--ink-tertiary:  #86868B;   /* Apple gray */
--ink-quaternary:#AEAEB2;   /* decorative only */

--accent:        #B8860B;   /* dark goldenrod — links, focus, CTA only */
--accent-subtle: rgba(184,134,11,0.08);

--border:        #D2D2D7;
--border-light:  #E8E8ED;
--surface-blur:  rgba(250,250,248,0.72);

--grid-line:     rgba(29,29,31,0.06);
```

### Type Scale
```css
--type-hero:     clamp(56px, 8vw, 120px);
--type-display:  clamp(40px, 5vw, 80px);
--type-title:    clamp(28px, 3vw, 48px);
--type-subtitle: clamp(20px, 2vw, 28px);
--type-body:     clamp(17px, 1.2vw, 21px);
--type-caption:  clamp(12px, 0.9vw, 14px);
--type-label:    clamp(10px, 0.7vw, 12px);
```

### Font Families (Tailwind extensions)
- `font-display`: `"PingFang SC", "Noto Sans SC", "Hiragino Sans GB", "Inter", -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif`
- `font-body`: same stack (body and UI)
- `font-mono`: `"JetBrains Mono", "SF Mono", "Fira Code", monospace` — **labels/coords/tags only**

### Font Loading Strategy
Prefer system fonts first (`PingFang SC` on Mac/iOS, `Hiragino Sans GB` on older Mac). Load Noto Sans SC (300/400/500/700/900) and Inter (300–700) and JetBrains Mono (200/400/500) from Google Fonts as progressive enhancement. Use `font-display: swap`. Subset Noto to Chinese characters + Latin where build pipeline allows. If Google Fonts unavailable, system stack is the experience — it must look good independently.

### Spacing
```css
--section-gap:   clamp(120px, 15vh, 200px);
--content-max:   1120px;
--hero-max:      1400px;
--body-max:      580px;
--side-pad:      clamp(24px, 5vw, 120px);
```

### Easing
```css
--ease-standard: cubic-bezier(0.25, 0.1, 0.25, 1.0);
--ease-emphasis: cubic-bezier(0.4, 0, 0, 1);
```

---

## 3. Tailwind Config Changes

Add to `theme.extend`:
- `fontFamily`: display, body, mono as above
- `colors`: expose token values as Tailwind color names where needed for utility classes
- `spacing`: expose `section-gap` via custom spacing if useful

---

## 4. `index.html` Changes

Add Google Fonts `<link rel="preconnect">` + stylesheet for:
- Noto Sans SC: weights 300,400,500,700,900
- Inter: weights 300,400,500,600,700
- JetBrains Mono: weights 200,400,500

Keep as progressive enhancement — if fonts fail, the system stack renders acceptably.

---

## 5. `src/main.tsx` Changes

Import `./styles/tokens.css` before `./shadcn.css`.

---

## 6. Component-by-Component Spec

### 6.1 SiteHeader

**File:** `src/components/layout/SiteHeader.tsx`

- Height: 48px, `position: fixed`, `z-index: 30`
- Default: `background: transparent`
- Scrolled (>20px): `background: var(--surface-blur)`, `backdrop-filter: blur(20px)`, `border-bottom: 1px solid var(--border-light)`
- Transition: `background 0.3s var(--ease-standard)`
- Logo left: "南大信息" Chinese text, `--ink-primary`, weight 600, `--type-body` size. No icon/badge.
- Nav right: 服务 / 关于 / 案例 / 资源 / 联系 (5 items — one per actual page section with a matching `id` anchor). `--type-caption`, weight 400, `--ink-secondary`. Spacing: 36px between items. Hover: `--ink-primary`, 0.2s transition. No underline on hover.
- Section anchor map: `services` → ServicesSection, `about` → AdvantagesSection, `cases` → CasesSection, `insights` → InsightsSection, `contact` → ContactSection. Every nav item maps to a real `id`.
- Language toggle: 简 | 繁 | EN. `--type-label`, `--ink-tertiary`. Active: `--ink-primary`. Separator `|` in `--ink-quaternary`.
- No CTA button in nav. The nav never has a filled element.
- Mobile: hamburger (2 lines, not 3). Full-screen overlay, `--bg-primary` background, all 5 nav items stacked with generous vertical spacing.

**Preserved:** `LanguageContext` integration, scroll detection logic, `scrollToSection` helper.

---

### 6.2 HeroSection

**File:** `src/sections/home/HeroSection.tsx`

- `min-height: 100vh`, `--bg-primary` background
- Layout: left-weighted. Headline block starts at ~55% vertical, left-aligned, left padding `--side-pad`, right margin leaves 35–40% as breathing room.
- Label above headline: "CROSS-BORDER SERVICES" — `font-mono`, 11px, letter-spacing 0.15em, `--ink-tertiary`. Followed by 1px `--grid-line` horizontal rule, 40px wide.
- Headline (Chinese, left-aligned, NO centering):
  - Line 1: `跨境` — `--type-hero`, weight 900, `--ink-primary`, line-height 0.95
  - Line 2: `创业落地` — `--type-display`, weight 700, `--ink-primary`, line-height 1.0
  - (Two lines only, not three — cleaner, more disciplined)
- Sub-headline: `粤港澳大湾区一站式创业服务` — `--type-subtitle`, weight 400, `--ink-secondary`, 24px below headline
- CTA: `了解我们的服务 →` — `--type-body`, `--accent`, weight 500. Arrow translates right 6px on hover, 0.2s. Underline slides in on hover.
- Background layer (non-competing):
  - Inline SVG: GBA network. Nodes: HK, 深圳, 广州, 澳门, 南京. Lines: 0.5px stroke, `--border-light`, opacity 0.18. Nodes: 5px circles, `--border`, opacity 0.25. Total SVG opacity 0.2 — barely visible texture.
  - Giant character `湾` — absolute positioned right side, 30vw font-size, weight 900, `--ink-primary`, opacity 0.025. Felt, not seen.
  - Coordinate label `22.3°N 114.2°E` — bottom-right, `font-mono`, 11px, `--ink-quaternary`
- Load sequence (CSS keyframes, no JS):
  1. Nav: `opacity 0→1`, 0.5s, delay 0
  2. Network SVG: `stroke-dashoffset` draw, 1.5s, delay 0.2s
  3. Label + headline: `opacity 0→1` + `translateY 24px→0`, 0.8s, delay 0.4s
  4. Tagline + CTA: same, delay 0.9s
- No scroll indicator. Hero is quiet — nothing competes with the headline below the CTA.
- `prefers-reduced-motion`: all animations disabled.

---

### 6.3 ServicesSection

**File:** `src/sections/home/ServicesSection.tsx`

- Background: `--bg-secondary` (alternating section)
- Section label: "SERVICES" — `font-mono`, 11px, letter-spacing 0.15em, `--ink-tertiary`. Paired with 1px `--grid-line` line.
- Headline: `我们做什么` — `--type-display`, weight 700, `--ink-primary`. Left-aligned.
- Sub: `两大核心业务，覆盖跨境创业全链条` — `--type-body`, weight 400, `--ink-secondary`
- Layout: two columns, NOT cards. Vertical separator: 1px `--border-light`.
  - Left col (55%): `01` (mono, `--type-title`, weight 200, `--ink-quaternary`) → `开办实业` (`--type-title`, weight 700) → `香港及大湾区企业设立与运营` (`--type-body`, `--ink-secondary`) → description (max 420px) → tags (`font-mono`, `--type-caption`, `--ink-tertiary`, dot-separated) → `了解更多 →` (`--accent`, `--type-body`, weight 500)
  - Right col (45%): same structure, `02 / 商业项目孵化`
- Tags style: inline text `公司注册 · 合规咨询 · 运营搭建`, `font-mono`, `--type-caption`, `--ink-tertiary`. No pills, no chips.
- Hover on column: `background-color: --bg-elevated`, `transition: 0.5s`. Subtle, not showy.
- No borders around columns. The vertical separator line is the only structural element.

---

### 6.4 AdvantagesSection (About + Why)

**File:** `src/sections/home/AdvantagesSection.tsx`

Split into two conceptual blocks within one section:

**Block A — About intro**
- Label "ABOUT" + 1px line
- Two paragraphs. First: `--type-body`, weight 400, `--ink-secondary`, max 580px. Second: same but `--ink-tertiary` — it is the motto/ethos line, rendered slightly smaller and with slightly more letter-spacing to distinguish it without changing typeface. No italic, no serif change. Just weight and color distinction.
- Left-aligned. Max-width `--body-max`.

**Block B — Why us (differentiators)**
- Separator: 1px `--border-light` full width, with `var(--section-gap)` above and 80px below
- Label "WHY NJU.HK" + 1px line
- Headline: `为什么选择我们` — `--type-display`, weight 700
- Four items, full-width stacked rows. Each row: 60px vertical padding, 1px `--border-light` top.
  - Left: ordinal `01`–`04` — `font-mono`, `--type-display`, weight 200, `--ink-quaternary`. **Static — no counter animation.** Revealed with the row via scroll-reveal.
  - Right: title (`--type-title`, weight 600, `--ink-primary`) + one-line description (`--type-body`, `--ink-secondary`) on same line with 24px gap
- Scroll reveal: fade-up 20px, 0.6s, staggered 200ms per row.
- No hover decoration on rows.

---

### 6.5 CasesSection

**File:** `src/sections/home/CasesSection.tsx`

- Background: `--bg-primary`
- Label "CASES" + 1px line
- Headline: `成功案例` — `--type-display`, weight 700
- Two cases as editorial rows. Each row spans full content width, separated by 1px `--border-light`.
  - Row structure (horizontal on desktop, stacked on mobile):
    - Left zone (25%): client type in `font-mono`, `--type-caption`, caps, `--ink-tertiary`. Service tag below: dot + service name, `font-mono`, `--type-label`, `--ink-quaternary`.
    - Center zone (40%): challenge text — `--type-body`, `--ink-secondary`
    - Right zone (35%): result — `--type-body` weight 600, `--ink-primary`. Outcome as a punchy statement.
  - Row ordinal `01` / `02` — `font-mono`, `--type-label`, `--ink-quaternary`, top-left of row
- No hover effects on rows. Pure editorial reading.
- Approach/solution text omitted from row view — keep only challenge + result to maintain density discipline.

---

### 6.6 InsightsSection

**File:** `src/sections/home/InsightsSection.tsx`

- Background: `--bg-secondary`
- Label "INSIGHTS" + 1px line
- Headline: `资源与洞察` — `--type-display`, weight 700
- Three insights as stacked horizontal rows (newspaper index style):
  - Each row: 1px `--border-light` top, 32px vertical padding
  - Left: category — `font-mono`, `--type-label`, caps, letter-spacing 0.15em, `--ink-tertiary`
  - Center (flex-1): title — `--type-subtitle`, weight 600, `--ink-primary`
  - Right (hidden on mobile): excerpt — `--type-body`, `--ink-tertiary`, max 280px
- Row hover: title transitions `--ink-primary → --accent` (0.2s). No background change.
- "Coming soon" indicator: below all rows, `font-mono`, `--type-label`, `--ink-quaternary`. One line only.
- No borders, no backgrounds, no pills, no icons.

---

### 6.7 CTASection

**File:** `src/sections/home/CTASection.tsx`

- `min-height: 100vh`, `--bg-primary` background
- Content dead-center (flex + justify-center + align-center)
- Only three elements:
  1. `准备好了？` — `--type-display`, weight 700, `--ink-primary`
  2. `让我们开始您的跨境创业之旅` — `--type-subtitle`, weight 400, `--ink-secondary`, 16px below
  3. `联系我们 →` — `--accent`, `--type-title`, weight 500, 48px below. Arrow translates 8px on hover.
- Absolutely nothing else. No background effects, no decorative SVG, no gradient.
- This is the most austere section. The restraint IS the message.

---

### 6.8 ContactSection

**File:** `src/sections/home/ContactSection.tsx`

- Background: `--bg-secondary`
- Label "CONTACT" + 1px line
- Headline: `联系支持` — `--type-display`, weight 700

**Layout:** Left column (40%) + right column (60%)

**Left column — contact info:**
- No panel, no border, no background. Just text.
- `dl` structure. Each entry: `dt` label (`font-mono`, `--type-label`, caps, `--ink-tertiary`) / `dd` value (`--type-body`, `--ink-secondary`). 24px gap between entries.
- Address, phone, email, website. Phone and email are `<a>` links; hover: `--accent`.

**Right column — inquiry form (editorial style):**
- No card container, no rounded border panel.
- Form fields: bottom-border-only style (1px `--border`, no box around field). Label floats above as `font-mono`, `--type-label`, `--ink-tertiary`. Input text: `--type-body`, `--ink-primary`, weight 400.
- Focus state: bottom border becomes 1px `--accent`. No box-shadow glow.
- Select: same bottom-border style. Styled via CSS, consistent with inputs.
- Textarea: same. 4 rows.
- Submit: full-width, 1px `--border` border, `--bg-primary` fill, `--ink-primary` text, `--type-body`, weight 500. On hover: border `--accent`, text `--accent`, background stays `--bg-primary`. Transition 0.3s.
- Error states: text in `--accent` below field. No red, no icons.
- Success/error messages: `--type-body`, `--ink-secondary`. No colored backgrounds.

**Preserved logic:** `validate()`, `handleSubmit()`, `handleChange()`, API call to `CONTACT_API_ENDPOINT`, all three language variants of copy, `ContactFormData` interface with exact field names (`name`, `phone`, `email`, `service`, `company`, `message`), `ContactFormErrors` type, payload shape `{ ...data, language }` sent as JSON, all validation rules (name/phone/email/service/message required; email regex), all error message strings in zh-CN / zh-HK / en, all `serviceOptions` values (`industrial`, `incubation`, `both`, `other`).

---

### 6.9 SiteFooter

**File:** `src/components/layout/SiteFooter.tsx`

- `--bg-primary` background (not dark)
- 1px `--border` top, full width
- 80px top padding
- Three-column layout:
  - Left: "南大信息与服务（香港）有限公司" — `--type-caption`, weight 600, `--ink-primary`. Then one-line description `--type-caption`, `--ink-tertiary`.
  - Center: quick links — 服务 / 关于我们 / 联系. `--type-caption`, `--ink-secondary`, vertical list, 16px gap. Hover: `--ink-primary`.
  - Right: contact coords. `Hong Kong · 22.3°N 114.2°E` — `font-mono`, `--type-label`, `--ink-quaternary`. `enquiry@nju.hk` — `--type-caption`, `--ink-secondary`, hover `--accent`.
- 60px below three-col, 1px `--border-light`, then 20px, then copyright: `© {new Date().getFullYear()} NJU Info & Services (HK) Ltd.` — dynamic year via JS, `--type-label`, `--ink-quaternary`.
- No scan-line overlay. No glows. No decorative elements.

---

## 7. Shared Utilities

### `useReveal` hook (`src/hooks/use-reveal.ts`)
- IntersectionObserver, threshold 0.15
- Returns `{ ref, visible }` — `visible` triggers a CSS class
- No `useCounter` hook — ordinals are static text, revealed with the row.

### Scroll reveal CSS pattern
```css
.reveal { opacity: 0; transform: translateY(20px); }
.reveal.visible { opacity: 1; transform: translateY(0); transition: opacity 0.6s var(--ease-standard), transform 0.6s var(--ease-standard); }
@media (prefers-reduced-motion: reduce) { .reveal, .reveal.visible { opacity: 1; transform: none; transition: none; } }
```

Applied via `className={`reveal${visible ? ' visible' : ''}`}` pattern.

---

## 8. What Is NOT Changing

- `src/i18n/LanguageContext.tsx` — untouched
- `src/App.tsx` — untouched
- `src/lib/utils.ts` — untouched
- `src/components/ui/*` — untouched (shadcn components, not used in new design)
- Build pipeline (`scripts/build.mjs`, esbuild config) — untouched
- `CONTACT_API_ENDPOINT` value and submission logic — untouched
- All three language variants of all content strings — preserved and expanded where needed

---

## 9. File Creation/Modification Summary

| Action | File |
|--------|------|
| NEW | `src/styles/tokens.css` |
| MODIFY | `tailwind.config.js` |
| MODIFY | `index.html` |
| MODIFY | `src/main.tsx` |
| REWRITE | `src/components/layout/SiteHeader.tsx` |
| REWRITE | `src/components/layout/SiteFooter.tsx` |
| REWRITE | `src/pages/Home.tsx` |
| REWRITE | `src/sections/home/HeroSection.tsx` |
| REWRITE | `src/sections/home/ServicesSection.tsx` |
| REWRITE | `src/sections/home/AdvantagesSection.tsx` |
| REWRITE | `src/sections/home/CasesSection.tsx` |
| REWRITE | `src/sections/home/InsightsSection.tsx` |
| REWRITE | `src/sections/home/CTASection.tsx` |
| REWRITE | `src/sections/home/ContactSection.tsx` |

Total: 1 new file, 13 rewrites/modifications.

---

## 10. Self-Check Against Design Principles

- [x] Monospace limited to labels, coords, tags, ordinals — not body/headings
- [x] Accent (`#B8860B`) appears only in links, hover/focus, CTA text — never decorative
- [x] Left-weighted asymmetric layouts throughout
- [x] Zero card patterns in any section
- [x] Hero: network SVG at opacity 0.2, background char at 0.025 — non-competing. No scroll indicator.
- [x] Chinese typography: system-first stack, `PingFang SC` / `Hiragino Sans GB` primary
- [x] All animations ≤ 0.8s, no parallax, no floating. Ordinals are static.
- [x] Contact form: bottom-border-only fields, no shadcn panel aesthetic. All field names, payload shape, validation, and translation keys preserved exactly.
- [x] Nav items: 5 items, each maps to a real section anchor
- [x] Copyright: dynamic year via `new Date().getFullYear()`
- [x] All domain/email/brand references use `nju.hk`
- [x] Copy minimal across all sections
- [x] No shadcn visual language, no default Tailwind rhythm

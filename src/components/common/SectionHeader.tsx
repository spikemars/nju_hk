/**  
 * @file SectionHeader.tsx  
 * @description Reusable section header component with optional eyebrow and subtitle.  
 */

import React from 'react'

/** Props for SectionHeader component. */
interface SectionHeaderProps {
  /** Optional small label above the title. */
  eyebrow?: string
  /** Main title text. */
  title: string
  /** Optional subtitle or description under the title. */
  subtitle?: string
  /** Horizontal alignment of the content. */
  align?: 'left' | 'center'
}

/**  
 * @description Standardized header used across major sections.  
 */
export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'left',
}) => {
  const alignment =
    align === 'center' ? 'items-center text-center' : 'items-start text-left'

  return (
    <div className={`flex flex-col gap-2 ${alignment}`}>
      {eyebrow && (
        <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
          {eyebrow}
        </div>
      )}
      <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
        {title}
      </h2>
      {subtitle && (
        <p className="max-w-2xl text-sm text-slate-600 sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  )
}
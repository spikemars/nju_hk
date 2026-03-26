import React, { useState } from 'react'
import { useLanguage, type Language } from '../../i18n/LanguageContext'
import { useReveal } from '../../hooks/use-reveal'

const CONTACT_API_ENDPOINT = 'http://localhost:3001/api/contact'

interface ContactFormData {
  name: string
  phone: string
  email: string
  service: string
  company: string
  message: string
}

type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>

interface ContactCopy {
  label: string
  headline: string
  infoTitle: string
  addressLabel: string
  phoneLabel: string
  emailLabel: string
  websiteLabel: string
  formTitle: string
  success: string
  networkError: string
  labels: {
    name: string
    phone: string
    email: string
    service: string
    company: string
    message: string
    submit: string
  }
  serviceOptions: { value: string; label: string }[]
  errors: {
    nameRequired: string
    phoneRequired: string
    emailRequired: string
    emailInvalid: string
    serviceRequired: string
    messageRequired: string
  }
  selectPlaceholder: string
}

const getCopy = (language: Language): ContactCopy => {
  if (language === 'en') {
    return {
      label: 'CONTACT',
      headline: 'Connect',
      infoTitle: 'Contact Information',
      addressLabel: 'ADDR',
      phoneLabel: 'TEL',
      emailLabel: 'MAIL',
      websiteLabel: 'WEB',
      formTitle: 'Online Enquiry',
      success: 'Thank you for your enquiry. We will respond within one business day.',
      networkError: 'Submission failed. Please try again later.',
      labels: {
        name: 'NAME',
        phone: 'PHONE',
        email: 'EMAIL',
        service: 'SERVICE',
        company: 'COMPANY / PROJECT (optional)',
        message: 'MESSAGE',
        submit: 'Submit Enquiry',
      },
      serviceOptions: [
        { value: 'industrial',  label: 'Industrial establishment' },
        { value: 'incubation',  label: 'Project incubation' },
        { value: 'both',        label: 'Comprehensive (establishment + incubation)' },
        { value: 'other',       label: 'Other / Not sure yet' },
      ],
      errors: {
        nameRequired:    'Name required.',
        phoneRequired:   'Phone required.',
        emailRequired:   'Email required.',
        emailInvalid:    'Invalid email address.',
        serviceRequired: 'Please select a service.',
        messageRequired: 'Message required.',
      },
      selectPlaceholder: '— Select —',
    }
  }

  if (language === 'zh-HK') {
    return {
      label: 'CONTACT',
      headline: '聯絡支援',
      infoTitle: '聯絡方式',
      addressLabel: 'ADDR',
      phoneLabel: 'TEL',
      emailLabel: 'MAIL',
      websiteLabel: 'WEB',
      formTitle: '在線諮詢',
      success: '感謝您的諮詢，我們將在一個工作日內回覆您。',
      networkError: '提交失敗，請稍後再試。',
      labels: {
        name:    '姓名',
        phone:   '聯絡電話',
        email:   '電子郵箱',
        service: '感興趣的服務',
        company: '公司 / 項目名稱（選填）',
        message: '諮詢內容',
        submit:  '提交諮詢',
      },
      serviceOptions: [
        { value: 'industrial',  label: '開辦實業' },
        { value: 'incubation',  label: '項目孵化' },
        { value: 'both',        label: '綜合服務' },
        { value: 'other',       label: '其他 / 暫不確定' },
      ],
      errors: {
        nameRequired:    '請輸入姓名。',
        phoneRequired:   '請輸入聯絡電話。',
        emailRequired:   '請輸入電子郵箱。',
        emailInvalid:    '請輸入有效的郵箱地址。',
        serviceRequired: '請選擇感興趣的服務。',
        messageRequired: '請輸入諮詢內容。',
      },
      selectPlaceholder: '— 請選擇 —',
    }
  }

  return {
    label: 'CONTACT',
    headline: '联系支持',
    infoTitle: '联系方式',
    addressLabel: 'ADDR',
    phoneLabel: 'TEL',
    emailLabel: 'MAIL',
    websiteLabel: 'WEB',
    formTitle: '在线咨询',
    success: '感谢您的咨询，我们将在一个工作日内回复您。',
    networkError: '提交失败，请稍后重试。',
    labels: {
      name:    '姓名',
      phone:   '联系电话',
      email:   '电子邮箱',
      service: '感兴趣的服务',
      company: '公司 / 项目名称（选填）',
      message: '咨询内容',
      submit:  '提交咨询',
    },
    serviceOptions: [
      { value: 'industrial',  label: '开办实业' },
      { value: 'incubation',  label: '项目孵化' },
      { value: 'both',        label: '综合服务' },
      { value: 'other',       label: '其他 / 暂不确定' },
    ],
    errors: {
      nameRequired:    '请输入姓名。',
      phoneRequired:   '请输入联系电话。',
      emailRequired:   '请输入电子邮箱。',
      emailInvalid:    '请输入有效的邮箱地址。',
      serviceRequired: '请选择感兴趣的服务。',
      messageRequired: '请输入咨询内容。',
    },
    selectPlaceholder: '— 请选择 —',
  }
}

const validate = (values: ContactFormData, copy: ContactCopy): ContactFormErrors => {
  const e: ContactFormErrors = {}
  if (!values.name.trim())    e.name    = copy.errors.nameRequired
  if (!values.phone.trim())   e.phone   = copy.errors.phoneRequired
  if (!values.email.trim())   e.email   = copy.errors.emailRequired
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) e.email = copy.errors.emailInvalid
  if (!values.service.trim()) e.service = copy.errors.serviceRequired
  if (!values.message.trim()) e.message = copy.errors.messageRequired
  return e
}

/* ── Editorial field component ── */
const Field: React.FC<{
  id: string
  label: string
  error?: string
  children: React.ReactNode
}> = ({ id, label, error, children }) => (
  <div className="editorial-field">
    <label htmlFor={id}>{label}</label>
    {children}
    {error && <span className="field-error">{error}</span>}
  </div>
)

export const ContactSection: React.FC = () => {
  const { language } = useLanguage()
  const copy = getCopy(language)
  const { ref, visible } = useReveal()

  const [data, setData] = useState<ContactFormData>({
    name: '', phone: '', email: '', service: '', company: '', message: '',
  })
  const [errors, setErrors]       = useState<ContactFormErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setData(p => ({ ...p, [name]: value }))
    setErrors(p => ({ ...p, [name]: undefined }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitError(null)
    setSubmitted(false)
    const nextErrors = validate(data, copy)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return
    setSubmitting(true)
    try {
      const response = await fetch(CONTACT_API_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, language }),
      })
      if (!response.ok) throw new Error()
      setSubmitted(true)
      setData({ name: '', phone: '', email: '', service: '', company: '', message: '' })
    } catch {
      setSubmitError(copy.networkError)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      style={{
        background: 'var(--bg-secondary)',
        paddingTop: 'var(--section-gap)',
        paddingBottom: 'var(--section-gap)',
      }}
    >
      <div style={{ maxWidth: 'var(--content-max)', margin: '0 auto', padding: '0 var(--side-pad)' }}>
        <div className="section-label" style={{ marginBottom: 32 }}>{copy.label}</div>

        <div ref={ref} className={`reveal${visible ? ' visible' : ''}`}>
          <h2
            id="contact-heading"
            style={{
              fontSize: 'var(--type-display)',
              fontWeight: 700,
              color: 'var(--ink-primary)',
              lineHeight: 1.0,
              letterSpacing: '-0.02em',
              marginBottom: 72,
            }}
          >
            {copy.headline}
          </h2>
        </div>

        {/* Two-column layout */}
        <div
          className={`reveal${visible ? ' visible delay-1' : ''}`}
          style={{
            display: 'grid',
            gridTemplateColumns: '2fr 3fr',
            gap: 'clamp(40px, 6vw, 100px)',
            alignItems: 'start',
          }}
        >
          {/* Left — contact info */}
          <div>
            <dl style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
              {[
                {
                  label: copy.addressLabel,
                  content: 'Flat A2, East Wing, 18/F, TML Tower, Tsuen Wan, New Territories, H.K.S.A.R',
                  href: undefined,
                },
                {
                  label: copy.phoneLabel,
                  content: '+852 6393 8386',
                  href: 'tel:+85263938386',
                },
                {
                  label: copy.emailLabel,
                  content: 'enquiry@nju.hk',
                  href: 'mailto:enquiry@nju.hk',
                },
                {
                  label: copy.websiteLabel,
                  content: 'www.nju.hk',
                  href: 'https://www.nju.hk',
                },
              ].map(({ label, content, href }) => (
                <div key={label} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <dt style={{
                    fontFamily: '"JetBrains Mono", monospace',
                    fontSize: 'var(--type-label)',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: 'var(--ink-tertiary)',
                  }}>
                    {label}
                  </dt>
                  <dd style={{ margin: 0 }}>
                    {href ? (
                      <a
                        href={href}
                        target={href.startsWith('http') ? '_blank' : undefined}
                        rel={href.startsWith('http') ? 'noreferrer' : undefined}
                        style={{
                          fontSize: 'var(--type-body)',
                          color: 'var(--ink-secondary)',
                          textDecoration: 'none',
                          transition: 'color 0.2s',
                        }}
                        onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
                        onMouseLeave={e => (e.currentTarget.style.color = 'var(--ink-secondary)')}
                      >
                        {content}
                      </a>
                    ) : (
                      <span style={{ fontSize: 'var(--type-body)', color: 'var(--ink-secondary)', lineHeight: 1.65 }}>
                        {content}
                      </span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right — form */}
          <div>
            {submitted && (
              <p style={{
                fontSize: 'var(--type-body)',
                color: 'var(--ink-secondary)',
                marginBottom: 32,
                paddingBottom: 24,
                borderBottom: '1px solid var(--border-light)',
              }}>
                {copy.success}
              </p>
            )}
            {submitError && (
              <p style={{
                fontFamily: '"JetBrains Mono", monospace',
                fontSize: 'var(--type-caption)',
                color: 'var(--accent)',
                marginBottom: 24,
              }}>
                {submitError}
              </p>
            )}

            <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 36 }}>
                <Field id="name" label={copy.labels.name} error={errors.name}>
                  <input id="name" name="name" type="text" value={data.name} onChange={handleChange} />
                </Field>
                <Field id="phone" label={copy.labels.phone} error={errors.phone}>
                  <input id="phone" name="phone" type="tel" value={data.phone} onChange={handleChange} />
                </Field>
              </div>

              <Field id="email" label={copy.labels.email} error={errors.email}>
                <input id="email" name="email" type="email" value={data.email} onChange={handleChange} />
              </Field>

              <Field id="service" label={copy.labels.service} error={errors.service}>
                <select id="service" name="service" value={data.service} onChange={handleChange}>
                  <option value="">{copy.selectPlaceholder}</option>
                  {copy.serviceOptions.map(o => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
              </Field>

              <Field id="company" label={copy.labels.company} error={errors.company}>
                <input id="company" name="company" type="text" value={data.company} onChange={handleChange} />
              </Field>

              <Field id="message" label={copy.labels.message} error={errors.message}>
                <textarea id="message" name="message" rows={4} value={data.message} onChange={handleChange} />
              </Field>

              <div style={{ paddingTop: 8 }}>
                <button
                  type="submit"
                  disabled={submitting}
                  className="editorial-submit"
                >
                  {submitting
                    ? (language === 'en' ? 'Submitting…' : '提交中…')
                    : copy.labels.submit}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactSection

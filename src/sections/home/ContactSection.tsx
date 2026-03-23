/**
 * @file ContactSection.tsx
 * @description Contact/support section including contact details, map and validated inquiry form.
 */

import React, { useState } from 'react'
import { SectionHeader } from '../../components/common/SectionHeader'
import { useLanguage, type Language } from '../../i18n/LanguageContext'

/**
 * @description Backend API endpoint used to submit contact enquiries.
 * In development: make sure your Node server listens on this URL.
 * In production: replace with your deployed backend URL.
 */
const CONTACT_API_ENDPOINT = 'http://localhost:3001/api/contact'

/**
 * @interface ContactFormData
 * @description Shape of the contact form data.
 */
interface ContactFormData {
  /** Name of the contact person. */
  name: string
  /** Phone number string. */
  phone: string
  /** Email address string. */
  email: string
  /** Selected interested service. */
  service: string
  /** Company or project name. */
  company: string
  /** Message or inquiry details. */
  message: string
}

/**
 * @description Simple error map keyed by field name.
 */
type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>

/**
 * @interface ContactCopy
 * @description Localized labels and messages for the contact section.
 */
interface ContactCopy {
  title: string
  subtitle: string
  infoTitle: string
  addressLabel: string
  phoneLabel: string
  emailLabel: string
  websiteLabel: string
  formTitle: string
  formIntro: string
  success: string
  labels: {
    name: string
    phone: string
    email: string
    service: string
    company: string
    message: string
    submit: string
    requiredMark: string
  }
  serviceOptions: {
    value: string
    label: string
  }[]
  errors: {
    nameRequired: string
    phoneRequired: string
    emailRequired: string
    emailInvalid: string
    serviceRequired: string
    messageRequired: string
  }
}

/**
 * @description Returns localized copy for the contact section.
 * @param language Current language code.
 */
const getContactCopy = (language: Language): ContactCopy => {
  if (language === 'en') {
    return {
      title: 'Contact',
      subtitle:
        'Leave us a brief description of your needs. We will get back to you within one business day.',
      infoTitle: 'Contact information',
      addressLabel: 'Address',
      phoneLabel: 'Phone',
      emailLabel: 'Email',
      websiteLabel: 'Website',
      formTitle: 'Online enquiry',
      formIntro:
        'Please leave your basic information and a short description of your project. We will respond within one business day.',
      success:
        'Thank you for your enquiry. We will get back to you within one business day.',
      labels: {
        name: 'Name',
        phone: 'Phone',
        email: 'Email',
        service: 'Interested services',
        company: 'Company / Project name (optional)',
        message: 'Enquiry details',
        submit: 'Submit enquiry',
        requiredMark: '*',
      },
      serviceOptions: [
        {
          value: 'industrial',
          label:
            'Industrial establishment (company setup, preliminary services, etc.)',
        },
        {
          value: 'incubation',
          label:
            'Project incubation (location selection, resource matching, etc.)',
        },
        {
          value: 'both',
          label: 'Comprehensive support (establishment + incubation)',
        },
        {
          value: 'other',
          label: 'Other / Not sure yet',
        },
      ],
      errors: {
        nameRequired: 'Please enter your name.',
        phoneRequired: 'Please enter your contact phone number.',
        emailRequired: 'Please enter your email address.',
        emailInvalid: 'Please enter a valid email address.',
        serviceRequired: 'Please select at least one service of interest.',
        messageRequired: 'Please enter your enquiry.',
      },
    }
  }

  if (language === 'zh-HK') {
    return {
      title: '聯絡支援',
      subtitle:
        '歡迎透過以下方式與我們聯絡，簡要說明您的需求，我們將於一個工作日內回覆。',
      infoTitle: '聯絡方式',
      addressLabel: '地址',
      phoneLabel: '電話',
      emailLabel: '電郵',
      websiteLabel: '網站',
      formTitle: '在線諮詢',
      formIntro:
        '請留下您的基本資料與需求概況，我們會在一個工作日內與您聯絡。',
      success: '感謝您的諮詢，我們將在一個工作日內回覆您。',
      labels: {
        name: '姓名',
        phone: '聯絡電話',
        email: '電子郵箱',
        service: '感興趣的服務',
        company: '公司 / 項目名稱（選填）',
        message: '諮詢內容',
        submit: '提交諮詢',
        requiredMark: '*',
      },
      serviceOptions: [
        {
          value: 'industrial',
          label: '開辦實業（公司設立、公證服務、資歷對等互認等）',
        },
        {
          value: 'incubation',
          label: '項目孵化（目的地篩選、資源對接、加速計劃等）',
        },
        {
          value: 'both',
          label: '綜合服務（開辦實業 + 項目孵化）',
        },
        {
          value: 'other',
          label: '其他 / 暫不確定',
        },
      ],
      errors: {
        nameRequired: '請輸入姓名。',
        phoneRequired: '請輸入聯絡電話。',
        emailRequired: '請輸入電子郵箱。',
        emailInvalid: '請輸入有效的郵箱地址。',
        serviceRequired: '請選擇感興趣的服務。',
        messageRequired: '請輸入諮詢內容。',
      },
    }
  }

  return {
    title: '联系支持',
    subtitle:
      '欢迎通过以下方式与我们取得联系，简要说明您的需求，我们将在一个工作日内回复您。',
    infoTitle: '联系方式',
    addressLabel: '地址',
    phoneLabel: '电话',
    emailLabel: '电邮',
    websiteLabel: '网址',
    formTitle: '在线咨询',
    formIntro:
      '请留下您的基本信息与需求概况，我们会在一个工作日内与您联系。',
    success: '感谢您的咨询，我们将在一个工作日内回复您。',
    labels: {
      name: '姓名',
      phone: '联系电话',
      email: '电子邮箱',
      service: '感兴趣的服务',
      company: '公司 / 项目名称（选填）',
      message: '咨询内容',
      submit: '提交咨询',
      requiredMark: '*',
    },
    serviceOptions: [
      {
        value: 'industrial',
        label: '开办实业（公司设立、公证服务、资历对等互认等）',
      },
      {
        value: 'incubation',
        label: '项目孵化（目的地筛选、资源对接、加速计划等）',
      },
      {
        value: 'both',
        label: '综合服务（开办实业 + 项目孵化）',
      },
      {
        value: 'other',
        label: '其他 / 暂不确定',
      },
    ],
    errors: {
      nameRequired: '请输入姓名。',
      phoneRequired: '请输入联系电话。',
      emailRequired: '请输入电子邮箱。',
      emailInvalid: '请输入有效的邮箱地址。',
      serviceRequired: '请选择感兴趣的服务。',
      messageRequired: '请输入咨询内容。',
    },
  }
}

/**
 * @description Validates contact form fields and returns an error map.
 * @param values Current form values.
 * @param copy Localized copy containing error messages.
 */
const validate = (
  values: ContactFormData,
  copy: ContactCopy,
): ContactFormErrors => {
  const nextErrors: ContactFormErrors = {}

  if (!values.name.trim()) {
    nextErrors.name = copy.errors.nameRequired
  }

  if (!values.phone.trim()) {
    nextErrors.phone = copy.errors.phoneRequired
  }

  if (!values.email.trim()) {
    nextErrors.email = copy.errors.emailRequired
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    nextErrors.email = copy.errors.emailInvalid
  }

  if (!values.service.trim()) {
    nextErrors.service = copy.errors.serviceRequired
  }

  if (!values.message.trim()) {
    nextErrors.message = copy.errors.messageRequired
  }

  return nextErrors
}

/**
 * @description Validated contact section with information and inquiry form.
 */
export const ContactSection: React.FC = () => {
  const { language } = useLanguage()
  const copy = getContactCopy(language)

  const [data, setData] = useState<ContactFormData>({
    name: '',
    phone: '',
    email: '',
    service: '',
    company: '',
    message: '',
  })
  const [errors, setErrors] = useState<ContactFormErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  /**
   * @description Returns a localized generic network error message.
   */
  const getNetworkErrorMessage = (): string => {
    if (language === 'en') {
      return 'Submission failed. Please try again later.'
    }
    if (language === 'zh-HK') {
      return '提交失敗，請稍後再試。'
    }
    return '提交失败，请稍后重试。'
  }

  /**
   * @description Returns a localized "submitting" label.
   */
  const getSubmittingLabel = (): string => {
    if (language === 'en') {
      return 'Submitting...'
    }
    if (language === 'zh-HK') {
      return '提交中...'
    }
    return '提交中...'
  }

  /**
   * @description Handles client-side form submission and sends data to backend API.
   * @param event Form submission event.
   */
  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>,
  ): Promise<void> => {
    event.preventDefault()
    setSubmitError(null)
    setSubmitted(false)

    const nextErrors = validate(data, copy)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch(CONTACT_API_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...data,
          language,
        }),
      })

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`)
      }

      setSubmitted(true)
      setData({
        name: '',
        phone: '',
        email: '',
        service: '',
        company: '',
        message: '',
      })
    } catch (error) {
      setSubmitError(getNetworkErrorMessage())
    } finally {
      setIsSubmitting(false)
    }
  }

  /**
   * @description Handles controlled input field changes.
   * @param event Input change event.
   */
  const handleChange = (
    event:
      | React.ChangeEvent<HTMLInputElement>
      | React.ChangeEvent<HTMLTextAreaElement>
      | React.ChangeEvent<HTMLSelectElement>,
  ) => {
    const { name, value } = event.target
    setData((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const submitButtonLabel = isSubmitting
    ? getSubmittingLabel()
    : copy.labels.submit

  return (
    <section
      id="contact"
      className="border-b border-slate-200 bg-slate-50/80"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeader
          eyebrow="CONTACT"
          title={copy.title}
          subtitle={copy.subtitle}
        />

        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          {/* Contact information and map */}
          <div className="space-y-5">
            <div className="rounded-3xl border border-slate-200 bg-white p-6">
              <h3 className="text-sm font-semibold text-slate-900">
                {copy.infoTitle}
              </h3>
              <dl className="mt-3 space-y-2 text-sm text-slate-600">
                <div>
                  <dt className="font-medium text-slate-700">
                    {copy.addressLabel}
                  </dt>
                  <dd className="mt-1">
                    Flat A2, East Wing, 18/F, TML Tower, Tsuen Wan, New
                    Territories, H.K.S.A.R
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-slate-700">
                    {copy.phoneLabel}
                  </dt>
                  <dd className="mt-1">
                    <a
                      href="tel:+85263938386"
                      className="text-slate-700 hover:text-slate-900"
                    >
                      +852 6393 8386
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-slate-700">
                    {copy.emailLabel}
                  </dt>
                  <dd className="mt-1">
                    <a
                      href="mailto:enquiry@nju.hk"
                      className="text-slate-700 hover:text-slate-900"
                    >
                      enquiry@nju.hk
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-slate-700">
                    {copy.websiteLabel}
                  </dt>
                  <dd className="mt-1">
                    <a
                      href="https://www.niu.hk"
                      className="text-slate-700 hover:text-slate-900"
                      target="_blank"
                      rel="noreferrer"
                    >
                      www.niu.hk
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-100">
              {/* Static map embed; can be replaced with official map later. */}
              <iframe
                title="Map - Hong Kong"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d368082.07887862913!2d113.79640364999999!3d22.3526639!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3404008af8a4d8dd%3A0x4cf15b0a6fb8831!2sHong%20Kong!5e0!3m2!1sen!2shk!4v1700000000000"
                className="h-64 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Inquiry form */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-7">
            <h3 className="text-sm font-semibold text-slate-900">
              {copy.formTitle}
            </h3>
            <p className="mt-2 text-xs text-slate-600 sm:text-sm">
              {copy.formIntro}
            </p>

            {submitted && (
              <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-800 sm:text-sm">
                {copy.success}
              </div>
            )}

            {submitError && (
              <div className="mt-3 rounded-2xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-800 sm:text-sm">
                {submitError}
              </div>
            )}

            <form className="mt-4 space-y-4" onSubmit={handleSubmit} noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs font-medium text-slate-700 sm:text-sm"
                  >
                    {copy.labels.name}
                    <span className="text-amber-600">
                      {copy.labels.requiredMark}
                    </span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    value={data.name}
                    onChange={handleChange}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none ring-0 transition focus:border-slate-400 focus:bg-white"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-amber-700">{errors.name}</p>
                  )}
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs font-medium text-slate-700 sm:text-sm"
                  >
                    {copy.labels.phone}
                    <span className="text-amber-600">
                      {copy.labels.requiredMark}
                    </span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    value={data.phone}
                    onChange={handleChange}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none ring-0 transition focus:border-slate-400 focus:bg-white"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-amber-700">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-medium text-slate-700 sm:text-sm"
                >
                  {copy.labels.email}
                  <span className="text-amber-600">
                    {copy.labels.requiredMark}
                  </span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={data.email}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none ring-0 transition focus:border-slate-400 focus:bg-white"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-amber-700">{errors.email}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="service"
                  className="block text-xs font-medium text-slate-700 sm:text-sm"
                >
                  {copy.labels.service}
                  <span className="text-amber-600">
                    {copy.labels.requiredMark}
                  </span>
                </label>
                <select
                  id="service"
                  name="service"
                  value={data.service}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none ring-0 transition focus:border-slate-400 focus:bg-white"
                >
                  <option value="">
                    {language === 'en' ? 'Please select' : language === 'zh-HK' ? '請選擇' : '请选择'}
                  </option>
                  {copy.serviceOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                {errors.service && (
                  <p className="mt-1 text-xs text-amber-700">{errors.service}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="company"
                  className="block text-xs font-medium text-slate-700 sm:text-sm"
                >
                  {copy.labels.company}
                </label>
                <input
                  id="company"
                  name="company"
                  value={data.company}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none ring-0 transition focus:border-slate-400 focus:bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-medium text-slate-700 sm:text-sm"
                >
                  {copy.labels.message}
                  <span className="text-amber-600">
                    {copy.labels.requiredMark}
                  </span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={data.message}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none ring-0 transition focus:border-slate-400 focus:bg-white"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-amber-700">{errors.message}</p>
                )}
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex w-full items-center justify-center rounded-full bg-amber-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-amber-700 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {submitButtonLabel}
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
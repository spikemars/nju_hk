/**
 * @file SiteFooter.tsx
 * @description Global footer with organization info, brief description, contact details and copyright.
 */

import React from 'react'
import { useLanguage, type Language } from '../../i18n/LanguageContext'

/**
 * Returns localized footer description text.
 */
const getFooterDescription = (language: Language): string => {
  switch (language) {
    case 'zh-HK':
      return '由南京大學校友及具紀律部隊與公務員背景的專業團隊於香港創立，依託大灣區校友圈層與制度實務經驗，為有志於在大灣區開辦實業及推進商業項目孵化的各方，提供個性化、全方位服務。'
    case 'en':
      return 'Founded in Hong Kong by a team of Nanjing University alumni with disciplined services and civil service backgrounds, the company leverages a strong GBA network and institutional experience to provide tailored, end-to-end support for industrial establishment and project incubation.'
    default:
      return '由南京大学校友及具纪律部队与公务员背景的专业团队在香港创立，依托大湾区校友圈层与制度实务经验，为有志于在大湾区开办实业及推进商业项目孵化的各方，提供个性化、全方位服务。'
  }
}

/**
 * Returns localized footer title.
 */
const getFooterTitle = (language: Language): string => {
  switch (language) {
    case 'zh-HK':
      return '南大信息與服務（香港）有限公司'
    case 'en':
      return 'Nanda Information &amp; Services (Hong Kong) Limited'
    default:
      return '南大信息与服务（香港）有限公司'
  }
}

/**
 * @description Site-wide footer placed at the bottom of all pages.
 */
export const SiteFooter: React.FC = () => {
  const { language } = useLanguage()

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="text-sm font-semibold tracking-wide text-slate-900">
              {getFooterTitle(language)}
            </h3>
            <p className="mt-3 text-sm text-slate-600">
              {getFooterDescription(language)}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-900">
              {language === 'en' ? 'Contact' : language === 'zh-HK' ? '聯絡方式' : '联系方式'}
            </h4>
            <dl className="mt-3 space-y-1 text-sm text-slate-600">
              <div>
                <dt className="inline font-medium text-slate-700">
                  {language === 'en' ? 'Address: ' : language === 'zh-HK' ? '地址：' : '地址：'}
                </dt>
                <dd className="inline">
                  Flat A2, East Wing, 18/F, TML Tower, Tsuen Wan, New Territories, H.K.S.A.R
                </dd>
              </div>
              <div>
                <dt className="inline font-medium text-slate-700">
                  {language === 'en' ? 'Phone: ' : language === 'zh-HK' ? '電話：' : '电话：'}
                </dt>
                <dd className="inline">
                  <a
                    href="tel:+85263938386"
                    className="hover:text-slate-900"
                  >
                    +852 6393 8386
                  </a>
                </dd>
              </div>
              <div>
                <dt className="inline font-medium text-slate-700">
                  {language === 'en' ? 'Email: ' : language === 'zh-HK' ? '電郵：' : '电邮：'}
                </dt>
                <dd className="inline">
                  <a
                    href="mailto:enquiry@nju.hk"
                    className="hover:text-slate-900"
                  >
                    enquiry@nju.hk
                  </a>
                </dd>
              </div>
              <div>
                <dt className="inline font-medium text-slate-700">
                  {language === 'en' ? 'Website: ' : language === 'zh-HK' ? '網站：' : '网站：'}
                </dt>
                <dd className="inline">
                  <a
                    href="https://www.niu.hk"
                    className="hover:text-slate-900"
                    target="_blank"
                    rel="noreferrer"
                  >
                    www.niu.hk
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-900">
              {language === 'en' ? 'Cooperation' : language === 'zh-HK' ? '合作與連結' : '合作与链接'}
            </h4>
            <p className="mt-3 text-sm text-slate-600">
              {language === 'en'
                ? 'We welcome alumni and partners who are interested in developing businesses in Hong Kong and the Greater Bay Area to connect with us and explore practical collaboration.'
                : language === 'zh-HK'
                ? '歡迎有意赴港及大灣區發展的校友與合作夥伴與我們聯繫，一同鏈接政府、產業與專業服務資源。'
                : '欢迎有意赴港及大湾区发展的校友与合作伙伴与我们联系，一同链接政府、产业与专业服务资源。'}
            </p>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-200 pt-4 text-xs text-slate-500">
          © {new Date().getFullYear()} {getFooterTitle(language)}{' '}
          {language === 'en'
            ? 'All rights reserved.'
            : language === 'zh-HK'
            ? '版權所有。'
            : '保留所有权利。'}
        </div>
      </div>
    </footer>
  )
}

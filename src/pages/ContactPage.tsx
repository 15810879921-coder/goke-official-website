import React, { useEffect, useState } from 'react'
import { Check, CheckCircle2, Copy, Mail, MapPin, MessageSquare, Phone, Send } from 'lucide-react'
import type { BrandInfo, Lang, ProductCategory, RouteState } from '../types'
import { UI_COPY } from '../data/editorial'

interface ContactPageProps {
  lang: Lang
  brand: BrandInfo
  categories: ProductCategory[]
  initialCategory?: string
  initialProduct?: string
  onNavigate: (next: RouteState) => void
  onOpenWechat: () => void
}

export const ContactPage: React.FC<ContactPageProps> = ({
  lang,
  brand,
  categories,
  initialCategory = '',
  initialProduct = '',
  onNavigate,
  onOpenWechat,
}) => {
  const copy = UI_COPY[lang].contact
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [phone, setPhone] = useState('')
  const [country, setCountry] = useState('')
  const [category, setCategory] = useState(initialCategory || 'robots')
  const [productInterest, setProductInterest] = useState(initialProduct || '')
  const [herdSize, setHerdSize] = useState('1,000–5,000')
  const [message, setMessage] = useState('')
  const [consent, setConsent] = useState(true)
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (initialCategory) setCategory(initialCategory)
    if (initialProduct) {
      setProductInterest(initialProduct)
      const cnTpl = `您好，我方关注【${initialProduct}】，希望获取详细技术参数、适配工况说明及项目报价方案。`
      const enTpl = `Hello GOKE engineering team, we are evaluating "${initialProduct}" and would like technical specifications and a project quotation.`
      setMessage((prev) => {
        if (!prev || prev.startsWith('您好，我方关注【') || prev.startsWith('Hello GOKE engineering team, we are evaluating "')) {
          return lang === 'cn' ? cnTpl : enTpl
        }
        return prev
      })
    }
  }, [initialCategory, initialProduct, lang])

  const selectedCatObj = categories.find((c) => c.id === category)
  const selectedCatLabel = selectedCatObj
    ? lang === 'cn'
      ? selectedCatObj.cn
      : selectedCatObj.en
    : category

  const briefText = [
    `[GOKE Engineering Enquiry]`,
    `Name: ${name}`,
    `Email: ${email}`,
    `Company / Farm: ${company || '-'}`,
    `Phone / WhatsApp: ${phone || '-'}`,
    `Region: ${country || '-'}`,
    `Category: ${selectedCatLabel}`,
    `Model / Project: ${productInterest || '-'}`,
    `Herd Scale: ${herdSize}`,
    `Requirements: ${message || '-'}`,
  ].join('\n')

  const mailtoHref = `mailto:${brand.contact.email}?subject=${encodeURIComponent(
    `[GOKE Enquiry] ${productInterest || selectedCatLabel} - ${company || name}`
  )}&body=${encodeURIComponent(briefText)}`

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) {
      setError(lang === 'cn' ? '请填写您的姓名。' : 'Please enter your full name.')
      return
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(lang === 'cn' ? '请填写有效的工作邮箱地址。' : 'Please enter a valid work email address.')
      return
    }
    if (!consent) {
      setError(lang === 'cn' ? '请勾选隐私与商务咨询处理同意项。' : 'Please confirm consent so our engineering team can respond.')
      return
    }
    setError('')
    setSubmitted(true)
  }

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(briefText)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="min-h-screen bg-mineral-50 pt-[74px]">
      <section className="bg-canopy-900 py-14 text-white lg:py-16">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-10">
          <div className="text-xs font-semibold text-[#8FA395]">
            <button type="button" onClick={() => onNavigate({ page: 'home' })} className="hover:text-white">
              {lang === 'cn' ? '首页' : 'Home'}
            </button>
            <span className="mx-2">/</span>
            <span className="text-goke-300">{lang === 'cn' ? '联系我们' : 'Contact'}</span>
          </div>
          <h1 className="font-display-tight mt-3 max-w-3xl text-3xl font-extrabold sm:text-4xl lg:text-5xl">
            {copy.title}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#B5C4B9]">{copy.subtitle}</p>
        </div>
      </section>

      <section className="mx-auto max-w-8xl px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Direct Channels */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-mineral-200 bg-white p-6 sm:p-8">
              <h2 className="font-display-tight text-2xl font-extrabold text-canopy-900">
                {copy.directChannels}
              </h2>

              <div className="mt-6 space-y-5">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mineral-100 text-goke-600">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div className="tabular-nums">
                    <div className="text-xs font-semibold text-mineral-500">{copy.intlLabel}</div>
                    <a
                      href="tel:+861056299299"
                      className="mt-0.5 block text-lg font-bold text-canopy-900 hover:text-goke-600"
                    >
                      {brand.contact.phoneIntl}
                    </a>
                    <div className="mt-1 text-xs text-mineral-500">
                      {copy.hotlineLabel}: {brand.contact.hotline} · 24h: {brand.contact.mobile24h}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mineral-100 text-goke-600">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-xs font-semibold text-mineral-500">Email</div>
                    <a
                      href={`mailto:${brand.contact.email}`}
                      className="mt-0.5 block text-lg font-bold text-canopy-900 hover:text-goke-600"
                    >
                      {brand.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mineral-100 text-goke-600">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-xs font-semibold text-mineral-500">{copy.hqLabel}</div>
                    <div className="mt-0.5 text-sm font-semibold leading-relaxed text-canopy-900">
                      {lang === 'cn' ? brand.contact.addressCn : brand.contact.addressEn}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mineral-100 text-goke-600">
                    <MessageSquare className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-xs font-semibold text-mineral-500">{copy.wechatLabel}</div>
                    <div className="mt-1 flex items-center gap-3">
                      <span className="font-mono text-sm font-bold text-canopy-900">
                        {brand.contact.wechat}
                      </span>
                      <button
                        type="button"
                        onClick={onOpenWechat}
                        className="rounded-full bg-canopy-900 px-3 py-1 text-xs font-bold text-goke-300 hover:bg-canopy-800"
                      >
                        {lang === 'cn' ? '查看二维码' : 'Show QR Code'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Guidance Card */}
            <div className="rounded-2xl bg-canopy-900 p-6 text-white sm:p-7">
              <h3 className="font-display text-lg font-bold text-goke-300">
                {lang === 'cn' ? '如何更快获得精准报价？' : 'Faster Technical Proposals'}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#B5C4B9]">
                {lang === 'cn'
                  ? '建议在需求中补充您的牧场存栏规模（奶牛/肉牛/奶山羊）、牛舍通道宽度及现有电源/青贮条件，工程师通常在 24 小时内反馈选型清单。'
                  : 'Include your country, herd size (dairy, beef, or goat), barn alley layout, and whether this is a new build or retrofit so our engineers can size equipment accurately within 24 hours.'}
              </p>
            </div>
          </div>

          {/* Right Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-mineral-200 bg-white p-6 sm:p-10">
              {submitted ? (
                <div className="panel-enter py-4">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-goke-400/20 text-goke-700">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h2 className="font-display-tight mt-4 text-2xl font-extrabold text-canopy-900">
                    {copy.successTitle}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-mineral-600">{copy.successDesc}</p>

                  <pre className="mt-6 overflow-x-auto whitespace-pre-wrap rounded-xl border border-mineral-200 bg-mineral-50 p-4 font-mono text-xs leading-relaxed text-canopy-900">
                    {briefText}
                  </pre>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={mailtoHref}
                      className="btn-press inline-flex items-center gap-2 rounded-full bg-goke-400 px-6 py-3 text-sm font-bold text-canopy-950 hover:bg-goke-300"
                    >
                      <Mail className="h-4 w-4" />
                      <span>{copy.openMail}</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="btn-press inline-flex items-center gap-2 rounded-full border border-canopy-900 bg-canopy-900 px-5 py-3 text-sm font-bold text-white hover:bg-canopy-800"
                    >
                      {copied ? <Check className="h-4 w-4 text-goke-300" /> : <Copy className="h-4 w-4" />}
                      <span>{copied ? copy.copied : copy.copyBrief}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="rounded-full px-4 py-3 text-xs font-bold text-mineral-600 hover:text-canopy-900"
                    >
                      {copy.newInquiry}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h2 className="font-display-tight text-2xl font-extrabold text-canopy-900">
                      {copy.formTitle}
                    </h2>
                    <p className="mt-1.5 text-sm text-mineral-500">{copy.formSub}</p>
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700"
                    >
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="c-name" className="block text-xs font-bold text-canopy-900">
                        {copy.name} <span className="text-goke-600">*</span>
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={lang === 'cn' ? '例如：张先生' : 'Your full name'}
                        className="mt-1.5 w-full rounded-xl border border-mineral-300 bg-mineral-50 px-4 py-3 text-sm text-canopy-900 focus:border-goke-500 focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="c-email" className="block text-xs font-bold text-canopy-900">
                        {copy.email} <span className="text-goke-600">*</span>
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="mt-1.5 w-full rounded-xl border border-mineral-300 bg-mineral-50 px-4 py-3 text-sm text-canopy-900 focus:border-goke-500 focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="c-company" className="block text-xs font-bold text-canopy-900">
                        {copy.company}
                      </label>
                      <input
                        id="c-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder={lang === 'cn' ? '牧场或企业名称' : 'Farm or organization'}
                        className="mt-1.5 w-full rounded-xl border border-mineral-300 bg-mineral-50 px-4 py-3 text-sm text-canopy-900 focus:border-goke-500 focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="c-phone" className="block text-xs font-bold text-canopy-900">
                        {copy.phone}
                      </label>
                      <input
                        id="c-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={lang === 'cn' ? '手机或座机号' : '+Country code & number'}
                        className="mt-1.5 w-full rounded-xl border border-mineral-300 bg-mineral-50 px-4 py-3 text-sm text-canopy-900 focus:border-goke-500 focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="c-category" className="block text-xs font-bold text-canopy-900">
                        {copy.category}
                      </label>
                      <select
                        id="c-category"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-mineral-300 bg-mineral-50 px-4 py-3 text-sm text-canopy-900 focus:border-goke-500 focus:bg-white focus:outline-none"
                      >
                        {categories.map((cat) => (
                          <option key={cat.id} value={cat.id}>
                            {lang === 'cn' ? cat.cn : cat.en}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="c-herd" className="block text-xs font-bold text-canopy-900">
                        {copy.herdSize}
                      </label>
                      <select
                        id="c-herd"
                        value={herdSize}
                        onChange={(e) => setHerdSize(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-mineral-300 bg-mineral-50 px-4 py-3 text-sm text-canopy-900 focus:border-goke-500 focus:bg-white focus:outline-none"
                      >
                        <option value="< 500">{lang === 'cn' ? '500 头以下' : 'Under 500 head'}</option>
                        <option value="500–1,000">{lang === 'cn' ? '500–1,000 头' : '500–1,000 head'}</option>
                        <option value="1,000–5,000">{lang === 'cn' ? '1,000–5,000 头' : '1,000–5,000 head'}</option>
                        <option value="5,000–10,000+">{lang === 'cn' ? '5,000–10,000+ 头万头牧场' : '5,000–10,000+ mega-farm'}</option>
                        <option value="Distributor / EPC">{lang === 'cn' ? '渠道代理 / EPC 总包商' : 'Distributor / EPC Partner'}</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="c-product" className="block text-xs font-bold text-canopy-900">
                        {copy.productInterest}
                      </label>
                      <input
                        id="c-product"
                        type="text"
                        value={productInterest}
                        onChange={(e) => setProductInterest(e.target.value)}
                        placeholder={lang === 'cn' ? '例如：9ZTL 推料机器人 / TMR 中央厨房' : 'e.g. GOKE 9ZTL, TMR Central Kitchen'}
                        className="mt-1.5 w-full rounded-xl border border-mineral-300 bg-mineral-50 px-4 py-3 text-sm text-canopy-900 focus:border-goke-500 focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-country" className="block text-xs font-bold text-canopy-900">
                        {copy.country}
                      </label>
                      <input
                        id="c-country"
                        type="text"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        placeholder={lang === 'cn' ? '例如：内蒙古 / 山东 / 海外地区' : 'e.g. Germany, UAE, Brazil, China'}
                        className="mt-1.5 w-full rounded-xl border border-mineral-300 bg-mineral-50 px-4 py-3 text-sm text-canopy-900 focus:border-goke-500 focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="c-message" className="block text-xs font-bold text-canopy-900">
                      {copy.message}
                    </label>
                    <textarea
                      id="c-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={
                        lang === 'cn'
                          ? '请描述您的牛舍结构、计划投产时间或希望了解的装备配置...'
                          : 'Tell us about your barn layout, target delivery window, or equipment requirements...'
                      }
                      className="mt-1.5 w-full rounded-xl border border-mineral-300 bg-mineral-50 px-4 py-3 text-sm text-canopy-900 focus:border-goke-500 focus:bg-white focus:outline-none"
                    />
                  </div>

                  <label className="flex items-start gap-2.5 text-xs text-mineral-600">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-0.5 h-4 w-4 rounded border-mineral-300 accent-goke-600"
                    />
                    <span>{copy.consent}</span>
                  </label>

                  <button
                    type="submit"
                    className="btn-press inline-flex w-full items-center justify-center gap-2 rounded-full bg-canopy-900 px-6 py-4 text-sm font-bold text-white hover:bg-canopy-800 sm:w-auto sm:px-9"
                  >
                    <Send className="h-4 w-4 text-goke-300" />
                    <span>{copy.submit}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

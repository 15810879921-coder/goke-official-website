import React, { useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
  ChevronDown,
  Download,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react'
import type { BrandInfo, Lang, Product, ProductCategory, RouteState } from '../types'
import {
  CASE_STUDIES,
  FAQS,
  HERO_SLIDES,
  INSIGHT_ARTICLES,
  PATENTS,
  UI_COPY,
  WORKFLOW_STAGES,
} from '../data/editorial'
import { Reveal } from '../components/Reveal'
import { useInView } from '../hooks/useInView'
import { useCountUp } from '../hooks/useCountUp'

interface HomePageProps {
  lang: Lang
  brand: BrandInfo
  categories: ProductCategory[]
  products: Product[]
  flagships: Product[]
  onNavigate: (next: RouteState) => void
}

export const HomePage: React.FC<HomePageProps> = ({
  lang,
  brand,
  categories,
  products,
  flagships,
  onNavigate,
}) => {
  const copy = UI_COPY[lang]
  const [heroIdx, setHeroIdx] = useState(0)
  const [activeFlagshipIdx, setActiveFlagshipIdx] = useState(0)
  const [workflowIdx, setWorkflowIdx] = useState(1) // Default focus on TMR Central Kitchen
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  const proofView = useInView(0.2)
  const yearsCount = useCountUp(20, proofView.inView, 950)
  const provincesCount = useCountUp(30, proofView.inView, 1050)
  const productsCount = useCountUp(products.length, proofView.inView, 1150)
  const efficiencyCount = useCountUp(50, proofView.inView, 1000)

  const activeSlide = HERO_SLIDES[heroIdx]
  const activeFlagship = flagships[activeFlagshipIdx] || flagships[0]
  const activeWorkflow = WORKFLOW_STAGES[workflowIdx]
  const coreCategories = categories.filter((c) => c.id !== 'accessories')
  const clients = lang === 'cn' ? brand.clientsCn : brand.clientsEn

  const productBySlug = (slug: string) => products.find((p) => p.slug === slug)

  return (
    <div className="bg-mineral-50">
      {/* =====================================================================
          ACT 1 · CINEMATIC FULL-BLEED HERO WITH INTERACTIVE DOMAIN SWITCHER
         ===================================================================== */}
      <section className="relative flex min-h-[92vh] flex-col justify-between overflow-hidden bg-canopy-950 pt-[74px] text-white">
        {/* Background Photography with subtle Ken Burns push-in */}
        <div className="absolute inset-0 overflow-hidden">
          <img
            key={activeSlide.id}
            src={activeSlide.image}
            alt={lang === 'cn' ? activeSlide.tabCn : activeSlide.tabEn}
            className="hero-ken-burns h-full w-full object-cover object-center"
          />
          {/* Asymmetric editorial dark scrim keeping left typography razor-sharp while letting machinery shine */}
          <div className="absolute inset-0 bg-[#070F0B]/50 sm:bg-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070F0B]/95 via-[#070F0B]/78 to-[#070F0B]/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070F0B] via-transparent to-[#070F0B]/45" />
        </div>

        {/* Hero Main Content */}
        <div className="relative z-10 mx-auto flex w-full max-w-8xl flex-1 flex-col justify-center px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
          <div key={activeSlide.id} className="studio-swap max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-canopy-950/55 px-3.5 py-1.5 text-xs font-semibold text-goke-300 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-goke-400" />
              <span>
                {lang === 'cn'
                  ? '国家级专精特新“小巨人” · 2024 奶业重大科技创新成果'
                  : 'National “Little Giant” Enterprise · 2024 Dairy Innovation Award'}
              </span>
            </div>

            <h1 className="font-display-tight mt-6 text-[2.45rem] font-extrabold leading-[1.05] text-white sm:text-5xl lg:text-[4.35rem]">
              {lang === 'cn' ? activeSlide.headlineCn : activeSlide.headlineEn}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#D4DFD7] sm:text-lg">
              {lang === 'cn' ? activeSlide.subCn : activeSlide.subEn}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'products', category: activeSlide.targetCategory })}
                className="btn-press group inline-flex items-center gap-2 rounded-full bg-goke-400 px-6 py-3.5 text-sm font-bold text-canopy-950 hover:bg-goke-300"
              >
                <span>{copy.hero.exploreCta}</span>
                <ArrowUpRight className="hover-arrow h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate({ page: 'product-detail', slug: activeSlide.targetSlug })}
                className="btn-press group inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm hover:border-white/50 hover:bg-white/15"
              >
                <span>{copy.hero.viewModel}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>

              <a
                href="./downloads/GOKE-Farm-Integrated-Solutions.pdf"
                download
                className="btn-press inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-[#C9D8CD] hover:text-white"
              >
                <Download className="h-4 w-4 text-goke-300" />
                <span>{copy.hero.brochureCta}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Interactive Signature Bottom Switcher Strip */}
        <div className="relative z-10 border-t border-white/12 bg-canopy-950/75 backdrop-blur-md">
          <div className="mx-auto grid max-w-8xl grid-cols-1 divide-y divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {HERO_SLIDES.map((slide, idx) => {
              const selected = idx === heroIdx
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setHeroIdx(idx)}
                  className={`group relative flex items-center justify-between px-5 py-4 text-left transition-[background-color] duration-200 sm:px-7 sm:py-5 ${
                    selected ? 'bg-white/[0.07]' : 'hover:bg-white/[0.03]'
                  }`}
                >
                  {/* Precision active top bar */}
                  <span
                    className={`absolute inset-x-0 top-0 h-[2px] transition-[opacity,transform] duration-300 ${
                      selected ? 'bg-goke-400 opacity-100' : 'bg-transparent opacity-0'
                    }`}
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-goke-300">0{idx + 1}</span>
                      <span
                        className={`font-display text-sm font-bold sm:text-base ${
                          selected ? 'text-white' : 'text-[#A8B9AD] group-hover:text-white'
                        }`}
                      >
                        {lang === 'cn' ? slide.tabCn : slide.tabEn}
                      </span>
                    </div>
                    <div className="mt-1 text-xs text-[#8FA395]">
                      {lang === 'cn' ? slide.statLabelCn : slide.statLabelEn}
                    </div>
                  </div>
                  <div className="font-display tabular-nums text-xl font-extrabold text-goke-300 sm:text-2xl">
                    {slide.statValue}
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          ACT 2 · VERIFIED METRICS & LEADING DAIRY CLIENT MARQUEE
         ===================================================================== */}
      <section ref={proofView.ref} className="border-b border-mineral-200 bg-white">
        <div className="mx-auto max-w-8xl px-4 py-14 sm:px-6 lg:px-10 lg:py-16">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-display-tight text-2xl font-extrabold leading-tight text-canopy-900 sm:text-3xl">
                {copy.home.proofHeading}
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:col-span-7">
              {[
                {
                  val: `${yearsCount}+`,
                  label: lang === 'cn' ? '年农牧装备深耕' : 'Years Engineering',
                },
                {
                  val: `${provincesCount}+`,
                  label: lang === 'cn' ? '省市及海外服务' : 'Provinces & Export',
                },
                {
                  val: `${productsCount}`,
                  label: lang === 'cn' ? '全系装备与备件' : 'Catalog Products',
                },
                {
                  val: `+${efficiencyCount}%`,
                  label: lang === 'cn' ? 'TMR 加工提效' : 'TMR Efficiency Gain',
                },
              ].map((stat, i) => (
                <div key={i} className="border-l border-mineral-200 pl-4">
                  <div className="font-display tabular-nums text-3xl font-extrabold text-canopy-900 sm:text-4xl">
                    {stat.val}
                  </div>
                  <div className="mt-1 text-xs font-medium text-mineral-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Trusted Dairy Leaders Strip */}
          <div className="mt-12 border-t border-mineral-100 pt-8">
            <div className="mb-4 text-xs font-semibold uppercase tracking-wider text-mineral-400">
              {copy.home.trustedBy}
            </div>
            <div className="relative overflow-hidden">
              <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent" />
              <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent" />
              <div className="partner-marquee gap-4">
                {[...clients, ...clients].map((client, idx) => (
                  <div
                    key={`${client}-${idx}`}
                    className="flex items-center gap-2.5 rounded-full border border-mineral-200 bg-mineral-50 px-5 py-2.5 text-sm font-bold text-mineral-700"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-goke-500" />
                    <span className="whitespace-nowrap">{client}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          ACT 3 · FLAGSHIP 4K STUDIO SHOWROOM (REAL MACHINERY, ZERO CARTOON SVGs)
         ===================================================================== */}
      <section className="mx-auto max-w-8xl px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display-tight text-3xl font-extrabold text-canopy-900 sm:text-4xl lg:text-[2.75rem]">
                {copy.home.flagshipTitle}
              </h2>
              <p className="mt-3.5 text-base leading-relaxed text-mineral-600">
                {copy.home.flagshipSub}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'products' })}
              className="btn-press group inline-flex shrink-0 items-center gap-2 rounded-full border border-canopy-900 bg-canopy-900 px-6 py-3 text-sm font-bold text-white hover:bg-canopy-800"
            >
              <span>{copy.home.browseAll}</span>
              <ArrowUpRight className="hover-arrow h-4 w-4 text-goke-300" />
            </button>
          </div>
        </Reveal>

        {/* Interactive Split Studio Showroom */}
        {activeFlagship && (
          <Reveal delayMs={80} className="mt-12">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Left Selector Column (All 8 4K Studio Flagships) */}
              <div className="flex flex-row gap-2 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:overflow-visible lg:pb-0">
                {flagships.map((item, idx) => {
                  const selected = idx === activeFlagshipIdx
                  return (
                    <button
                      key={item.slug}
                      type="button"
                      onClick={() => setActiveFlagshipIdx(idx)}
                      className={`group flex shrink-0 items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left transition-[background-color,border-color,color] duration-200 lg:w-full ${
                        selected
                          ? 'border-canopy-900 bg-canopy-900 text-white shadow-[0_12px_28px_rgba(11,22,16,0.14)]'
                          : 'border-mineral-200 bg-white text-canopy-900 hover:border-goke-500/60'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className={`font-mono text-[11px] font-semibold ${
                              selected ? 'text-goke-300' : 'text-mineral-400'
                            }`}
                          >
                            0{idx + 1}
                          </span>
                          {item.modelCode && (
                            <span
                              className={`font-mono text-[11px] ${
                                selected ? 'text-goke-300/90' : 'text-goke-700'
                              }`}
                            >
                              {item.modelCode}
                            </span>
                          )}
                        </div>
                        <div className="mt-0.5 truncate text-sm font-bold">
                          {lang === 'cn' ? item.titleCn : item.titleEn}
                        </div>
                      </div>
                      <ArrowRight
                        className={`hidden h-4 w-4 shrink-0 transition-transform duration-200 lg:block ${
                          selected
                            ? 'translate-x-0.5 text-goke-300'
                            : 'text-mineral-300 group-hover:translate-x-0.5 group-hover:text-canopy-900'
                        }`}
                      />
                    </button>
                  )
                })}
              </div>

              {/* Right Pure White Studio Stage */}
              <div className="flex flex-col overflow-hidden rounded-2xl border border-mineral-200 bg-white lg:col-span-8">
                <div className="relative flex min-h-[340px] flex-1 items-center justify-center bg-white p-6 sm:min-h-[430px] sm:p-10">
                  <img
                    key={activeFlagship.slug}
                    src={activeFlagship.image}
                    alt={lang === 'cn' ? activeFlagship.titleCn : activeFlagship.titleEn}
                    className="studio-swap max-h-[390px] w-full object-contain"
                  />

                  <div className="absolute left-5 top-5 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-canopy-900 px-3 py-1 text-xs font-bold text-goke-300">
                      {lang === 'cn' ? activeFlagship.categoryCn : activeFlagship.categoryEn}
                    </span>
                    {activeFlagship.modelCode && (
                      <span className="rounded-full border border-mineral-200 bg-mineral-50 px-3 py-1 font-mono text-xs font-semibold text-mineral-700">
                        {activeFlagship.modelCode}
                      </span>
                    )}
                  </div>
                </div>

                {/* Stage Specification Footer */}
                <div className="border-t border-mineral-200 bg-mineral-50 p-6 sm:p-8">
                  <div className="flex flex-col justify-between gap-6 xl:flex-row xl:items-end">
                    <div className="max-w-xl">
                      <h3 className="font-display-tight text-2xl font-extrabold text-canopy-900">
                        {lang === 'cn' ? activeFlagship.titleCn : activeFlagship.titleEn}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-mineral-600">
                        {lang === 'cn' ? activeFlagship.leadCn : activeFlagship.leadEn}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                      <button
                        type="button"
                        onClick={() => onNavigate({ page: 'product-detail', slug: activeFlagship.slug })}
                        className="btn-press group inline-flex items-center gap-1.5 rounded-full bg-canopy-900 px-5 py-2.5 text-xs font-bold text-white hover:bg-canopy-800"
                      >
                        <span>{copy.home.viewSpecs}</span>
                        <ArrowUpRight className="hover-arrow h-4 w-4 text-goke-300" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate({
                            page: 'contact',
                            category: activeFlagship.category,
                            product: lang === 'cn' ? activeFlagship.titleCn : activeFlagship.titleEn,
                          })
                        }
                        className="btn-press inline-flex items-center gap-1.5 rounded-full bg-goke-400 px-5 py-2.5 text-xs font-bold text-canopy-950 hover:bg-goke-300"
                      >
                        <span>{copy.home.requestQuote}</span>
                      </button>
                    </div>
                  </div>

                  {/* Key Metrics Bar */}
                  {(lang === 'cn' ? activeFlagship.metricsCn : activeFlagship.metricsEn).length > 0 && (
                    <div className="mt-6 grid grid-cols-2 gap-3 border-t border-mineral-200/80 pt-5 sm:grid-cols-4">
                      {(lang === 'cn' ? activeFlagship.metricsCn : activeFlagship.metricsEn)
                        .slice(0, 4)
                        .map((m, idx) => (
                          <div key={idx} className="rounded-lg bg-white px-3.5 py-2.5 border border-mineral-200/70">
                            <div className="font-display tabular-nums text-sm font-extrabold text-canopy-900 sm:text-base">
                              {m.value}
                            </div>
                            <div className="mt-0.5 text-[11.5px] text-mineral-500">{m.label}</div>
                          </div>
                        ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        )}

        {/* Quick Category Architecture Directory */}
        <Reveal delayMs={120} className="mt-10">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {coreCategories.map((cat) => {
              const count = products.filter((p) => p.category === cat.id).length
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onNavigate({ page: 'products', category: cat.id })}
                  className="hover-lift group rounded-xl border border-mineral-200 bg-white p-4 text-left hover:border-goke-500/70"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono tabular-nums text-xs font-semibold text-goke-700">
                      {count} {lang === 'cn' ? '款' : 'items'}
                    </span>
                    <ArrowUpRight className="hover-arrow h-3.5 w-3.5 text-mineral-400 group-hover:text-goke-600" />
                  </div>
                  <div className="mt-2 text-sm font-bold text-canopy-900">
                    {lang === 'cn' ? cat.cn : cat.en}
                  </div>
                </button>
              )
            })}
          </div>
        </Reveal>
      </section>

      {/* =====================================================================
          ACT 4 · DARK PRECISION FULL-CYCLE FARM WORKFLOW
         ===================================================================== */}
      <section className="bg-canopy-900 py-20 text-white lg:py-28">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="max-w-2xl">
              <h2 className="font-display-tight text-3xl font-extrabold text-white sm:text-4xl lg:text-[2.75rem]">
                {copy.home.workflowTitle}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#B5C4B9]">
                {copy.home.workflowSub}
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* 5 Interactive Process Steps */}
            <div className="space-y-2.5 lg:col-span-5">
              {WORKFLOW_STAGES.map((stage, idx) => {
                const selected = idx === workflowIdx
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setWorkflowIdx(idx)}
                    className={`w-full rounded-xl border p-5 text-left transition-[background-color,border-color] duration-200 ${
                      selected
                        ? 'border-goke-400/70 bg-canopy-800'
                        : 'border-white/10 bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.04]'
                    }`}
                  >
                    <div className="flex items-baseline gap-3">
                      <span
                        className={`font-mono text-xs font-bold ${
                          selected ? 'text-goke-300' : 'text-[#778C7D]'
                        }`}
                      >
                        {stage.step}
                      </span>
                      <h3 className="font-display text-lg font-bold text-white">
                        {lang === 'cn' ? stage.titleCn : stage.titleEn}
                      </h3>
                    </div>
                    {selected && (
                      <p className="mt-2.5 pl-7 text-sm leading-relaxed text-[#C2D0C6]">
                        {lang === 'cn' ? stage.descCn : stage.descEn}
                      </p>
                    )}
                  </button>
                )
              })}
            </div>

            {/* Synchronized Visual & Linked Equipment Panel */}
            <div className="lg:col-span-7">
              <div
                key={activeWorkflow.id}
                className="studio-swap flex h-full flex-col overflow-hidden rounded-2xl border border-white/12 bg-canopy-850"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-canopy-950">
                  <img
                    src={activeWorkflow.image}
                    alt={lang === 'cn' ? activeWorkflow.titleCn : activeWorkflow.titleEn}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-canopy-850 via-transparent to-transparent" />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div className="grid grid-cols-3 gap-4 border-b border-white/10 pb-6">
                    {activeWorkflow.kpis.map((kpi, i) => (
                      <div key={i}>
                        <div className="font-display tabular-nums text-xl font-extrabold text-goke-300 sm:text-2xl">
                          {kpi.value}
                        </div>
                        <div className="mt-1 text-xs text-[#A3B5A8]">
                          {lang === 'cn' ? kpi.labelCn : kpi.labelEn}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6">
                    <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#8FA395]">
                      {lang === 'cn' ? '该环节核心配置装备' : 'Core Equipment in This Stage'}
                    </div>
                    <div className="flex flex-wrap gap-2.5">
                      {activeWorkflow.featuredSlugs.map((slug) => {
                        const prod = productBySlug(slug)
                        if (!prod) return null
                        return (
                          <button
                            key={slug}
                            type="button"
                            onClick={() => onNavigate({ page: 'product-detail', slug })}
                            className="btn-press group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white hover:border-goke-400 hover:bg-white/10"
                          >
                            <span>{lang === 'cn' ? prod.titleCn : prod.titleEn}</span>
                            <ArrowUpRight className="hover-arrow h-3.5 w-3.5 text-goke-300" />
                          </button>
                        )
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          ACT 5 · EDITORIAL MEGA-FARM CASE STUDIES (ASYMMETRIC GRID)
         ===================================================================== */}
      <section className="mx-auto max-w-8xl px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display-tight text-3xl font-extrabold text-canopy-900 sm:text-4xl lg:text-[2.75rem]">
                {copy.home.casesTitle}
              </h2>
              <p className="mt-3.5 text-base leading-relaxed text-mineral-600">
                {copy.home.casesSub}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'projects' })}
              className="btn-press group inline-flex shrink-0 items-center gap-2 text-sm font-bold text-canopy-900 hover:text-goke-600"
            >
              <span>{copy.home.allCases}</span>
              <ArrowUpRight className="hover-arrow h-4 w-4 text-goke-600" />
            </button>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Lead Large Editorial Case */}
          <Reveal className="lg:col-span-7">
            <article
              onClick={() => onNavigate({ page: 'projects', slug: CASE_STUDIES[0].id })}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && onNavigate({ page: 'projects', slug: CASE_STUDIES[0].id })}
              className="hover-lift group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-mineral-200 bg-white"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-canopy-950">
                <img
                  src={CASE_STUDIES[0].image}
                  alt={lang === 'cn' ? CASE_STUDIES[0].titleCn : CASE_STUDIES[0].titleEn}
                  className="hover-img-zoom h-full w-full object-cover"
                />
                <div className="absolute left-4 top-4 rounded-full bg-canopy-950/85 px-3.5 py-1 text-xs font-semibold text-goke-300 backdrop-blur-sm">
                  {lang === 'cn' ? CASE_STUDIES[0].sectorCn : CASE_STUDIES[0].sectorEn}
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <div className="text-xs font-semibold text-mineral-500">
                  {lang === 'cn' ? CASE_STUDIES[0].locationCn : CASE_STUDIES[0].locationEn} · {CASE_STUDIES[0].year}
                </div>
                <h3 className="font-display-tight mt-2 text-2xl font-extrabold text-canopy-900 group-hover:text-goke-600">
                  {lang === 'cn' ? CASE_STUDIES[0].titleCn : CASE_STUDIES[0].titleEn}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-mineral-600">
                  {lang === 'cn' ? CASE_STUDIES[0].summaryCn : CASE_STUDIES[0].summaryEn}
                </p>

                <div className="mt-auto grid grid-cols-3 gap-4 border-t border-mineral-100 pt-6">
                  {CASE_STUDIES[0].metrics.map((m, idx) => (
                    <div key={idx}>
                      <div className="font-display tabular-nums text-xl font-extrabold text-canopy-900">
                        {m.value}
                      </div>
                      <div className="mt-0.5 text-xs text-mineral-500">
                        {lang === 'cn' ? m.labelCn : m.labelEn}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>

          {/* Right Stacked Case Studies */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            {CASE_STUDIES.slice(1).map((cs, idx) => (
              <Reveal key={cs.id} delayMs={(idx + 1) * 70}>
                <article
                  onClick={() => onNavigate({ page: 'projects', slug: cs.id })}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && onNavigate({ page: 'projects', slug: cs.id })}
                  className="hover-lift group grid cursor-pointer grid-cols-12 overflow-hidden rounded-2xl border border-mineral-200 bg-white"
                >
                  <div className="col-span-5 overflow-hidden bg-canopy-950">
                    <img
                      src={cs.image}
                      alt={lang === 'cn' ? cs.titleCn : cs.titleEn}
                      className="hover-img-zoom h-full min-h-[155px] w-full object-cover"
                    />
                  </div>
                  <div className="col-span-7 flex flex-col justify-between p-4 sm:p-5">
                    <div>
                      <div className="text-[11px] font-semibold text-goke-700">
                        {lang === 'cn' ? cs.sectorCn : cs.sectorEn}
                      </div>
                      <h3 className="font-display-tight mt-1 line-clamp-2 text-base font-bold leading-snug text-canopy-900 group-hover:text-goke-600">
                        {lang === 'cn' ? cs.titleCn : cs.titleEn}
                      </h3>
                    </div>
                    <div className="mt-3 flex items-center justify-between text-xs text-mineral-500">
                      <span className="font-mono font-bold text-canopy-900">{cs.metrics[0].value}</span>
                      <ArrowUpRight className="hover-arrow h-4 w-4 text-goke-600" />
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          ACT 6 · PATENTS, INSIGHTS & ENGINEERING FAQ
         ===================================================================== */}
      <section className="border-t border-mineral-200 bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-10">
          {/* Patents & Honors */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between rounded-2xl bg-canopy-900 p-7 text-white sm:p-9">
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-goke-400/15 text-goke-300">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <h2 className="font-display-tight mt-5 text-2xl font-extrabold sm:text-3xl">
                    {copy.home.patentsTitle}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#B5C4B9]">
                    {copy.home.patentsSub}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {(lang === 'cn' ? brand.honorsCn : brand.honorsEn).map((honor, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-[#E2EAE4]">
                        <Award className="mt-0.5 h-4 w-4 shrink-0 text-goke-300" />
                        <span>{honor}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'about' })}
                  className="btn-press group mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-5 py-2.5 text-xs font-bold text-white hover:bg-white/15"
                >
                  <span>{lang === 'cn' ? '查看企业历程与完整资质' : 'Explore Company Heritage'}</span>
                  <ArrowUpRight className="hover-arrow h-4 w-4 text-goke-300" />
                </button>
              </div>
            </Reveal>

            <Reveal delayMs={70} className="lg:col-span-7">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {PATENTS.map((pat) => (
                  <a
                    key={pat.code}
                    href={pat.url}
                    target="_blank"
                    rel="noreferrer"
                    className="hover-lift group flex flex-col justify-between rounded-2xl border border-mineral-200 bg-mineral-50 p-6 hover:border-goke-500/70 hover:bg-white"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold text-goke-700">{pat.code}</span>
                        <span className="font-mono text-xs text-mineral-400">{pat.year}</span>
                      </div>
                      <div className="mt-2 text-xs font-semibold text-mineral-500">
                        {lang === 'cn' ? pat.typeCn : pat.typeEn}
                      </div>
                      <h3 className="font-display-tight mt-2 text-base font-bold leading-snug text-canopy-900 group-hover:text-goke-600">
                        {lang === 'cn' ? pat.titleCn : pat.titleEn}
                      </h3>
                    </div>
                    <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-canopy-900">
                      <span>{lang === 'cn' ? 'Google Patents 核验' : 'Verify on Google Patents'}</span>
                      <ExternalLink className="h-3.5 w-3.5 text-goke-600" />
                    </div>
                  </a>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Global Insights */}
          <div className="mt-20 border-t border-mineral-200 pt-16">
            <Reveal>
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <h2 className="font-display-tight text-2xl font-extrabold text-canopy-900 sm:text-3xl">
                    {copy.home.insightsTitle}
                  </h2>
                  <p className="mt-2 text-sm text-mineral-600">{copy.home.insightsSub}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'insights' })}
                  className="group inline-flex items-center gap-1.5 text-sm font-bold text-canopy-900 hover:text-goke-600"
                >
                  <span>{copy.home.allInsights}</span>
                  <ArrowUpRight className="hover-arrow h-4 w-4 text-goke-600" />
                </button>
              </div>
            </Reveal>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {INSIGHT_ARTICLES.slice(0, 3).map((art, idx) => (
                <Reveal key={art.id} delayMs={idx * 65}>
                  <article
                    onClick={() => onNavigate({ page: 'insights', slug: art.id })}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === 'Enter' && onNavigate({ page: 'insights', slug: art.id })}
                    className="hover-lift group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-mineral-200 bg-white"
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-canopy-950">
                      <img
                        src={art.image}
                        alt={lang === 'cn' ? art.titleCn : art.titleEn}
                        className="hover-img-zoom h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-center justify-between text-xs text-mineral-500">
                        <span className="font-semibold text-goke-700">
                          {lang === 'cn' ? art.tagCn : art.tagEn}
                        </span>
                        <span className="font-mono">{art.date}</span>
                      </div>
                      <h3 className="font-display-tight mt-2.5 line-clamp-2 text-lg font-bold leading-snug text-canopy-900 group-hover:text-goke-600">
                        {lang === 'cn' ? art.titleCn : art.titleEn}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm text-mineral-600">
                        {lang === 'cn' ? art.excerptCn : art.excerptEn}
                      </p>
                      <div className="mt-auto flex items-center gap-1 pt-4 text-xs font-bold text-canopy-900">
                        <span>{lang === 'cn' ? '阅读全文' : 'Read Article'}</span>
                        <ArrowUpRight className="hover-arrow h-3.5 w-3.5 text-goke-600" />
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Engineering FAQ */}
          <div className="mt-20 grid grid-cols-1 gap-10 border-t border-mineral-200 pt-16 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <h2 className="font-display-tight text-2xl font-extrabold text-canopy-900 sm:text-3xl">
                {copy.home.faqTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-mineral-600">{copy.home.faqSub}</p>
            </Reveal>

            <div className="divide-y divide-mineral-200 rounded-2xl border border-mineral-200 bg-mineral-50/60 px-6 lg:col-span-8">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx
                return (
                  <div key={idx} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 text-left"
                    >
                      <span className="font-display text-base font-bold text-canopy-900">
                        {lang === 'cn' ? faq.qCn : faq.qEn}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-goke-600 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-3 pr-8 text-sm leading-relaxed text-mineral-600">
                        {lang === 'cn' ? faq.aCn : faq.aEn}
                      </p>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          ACT 7 · HIGH-IMPACT CONVERSION CLOSER
         ===================================================================== */}
      <section className="bg-goke-400 text-canopy-950">
        <div className="mx-auto flex max-w-8xl flex-col items-start justify-between gap-8 px-4 py-14 sm:px-6 lg:flex-row lg:items-center lg:px-10 lg:py-16">
          <div className="max-w-2xl">
            <h2 className="font-display-tight text-3xl font-extrabold sm:text-4xl">
              {copy.home.ctaTitle}
            </h2>
            <p className="mt-3 text-base font-medium text-canopy-900/80">{copy.home.ctaSub}</p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'contact' })}
              className="btn-press group inline-flex items-center gap-2 rounded-full bg-canopy-950 px-6 py-3.5 text-sm font-bold text-white hover:bg-canopy-800"
            >
              <span>{copy.home.ctaPrimary}</span>
              <ArrowUpRight className="hover-arrow h-4 w-4 text-goke-300" />
            </button>
            <a
              href="./downloads/GOKE-Farm-Integrated-Solutions.pdf"
              download
              className="btn-press inline-flex items-center gap-2 rounded-full border border-canopy-950/25 bg-white/75 px-6 py-3.5 text-sm font-bold text-canopy-950 hover:bg-white"
            >
              <Download className="h-4 w-4" />
              <span>{copy.home.ctaSecondary}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

import React, { useEffect, useState } from 'react'
import { ArrowLeft, ArrowUpRight, Clock } from 'lucide-react'
import type { Lang, Product, RouteState } from '../types'
import { INSIGHT_ARTICLES } from '../data/editorial'

interface InsightsPageProps {
  lang: Lang
  products: Product[]
  selectedId?: string
  onNavigate: (next: RouteState) => void
}

export const InsightsPage: React.FC<InsightsPageProps> = ({
  lang,
  products,
  selectedId,
  onNavigate,
}) => {
  const [readingId, setReadingId] = useState<string | null>(selectedId || null)

  useEffect(() => {
    setReadingId(selectedId || null)
  }, [selectedId])

  const activeArticle = readingId
    ? INSIGHT_ARTICLES.find((a) => a.id === readingId) || null
    : null

  if (activeArticle) {
    const relatedProd = activeArticle.relatedSlug
      ? products.find((p) => p.slug === activeArticle.relatedSlug)
      : undefined

    return (
      <div className="min-h-screen bg-mineral-50 pt-[74px]">
        <div className="border-b border-mineral-200 bg-white">
          <div className="mx-auto max-w-4xl px-4 py-4 sm:px-6">
            <button
              type="button"
              onClick={() => setReadingId(null)}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-canopy-900 hover:text-goke-600"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{lang === 'cn' ? '返回全部洞察资讯' : 'Back to All Insights'}</span>
            </button>
          </div>
        </div>

        <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:py-16">
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-mineral-500">
            <span className="rounded-full bg-goke-400/20 px-3 py-1 font-bold text-canopy-900">
              {lang === 'cn' ? activeArticle.tagCn : activeArticle.tagEn}
            </span>
            <span className="font-mono">{activeArticle.date}</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {lang === 'cn' ? activeArticle.readTimeCn : activeArticle.readTimeEn}
            </span>
          </div>

          <h1 className="font-display-tight mt-4 text-3xl font-extrabold leading-tight text-canopy-900 sm:text-4xl">
            {lang === 'cn' ? activeArticle.titleCn : activeArticle.titleEn}
          </h1>

          <p className="mt-4 text-lg leading-relaxed text-mineral-600">
            {lang === 'cn' ? activeArticle.excerptCn : activeArticle.excerptEn}
          </p>

          <div className="mt-8 overflow-hidden rounded-2xl border border-mineral-200 bg-canopy-950">
            <img
              src={activeArticle.image}
              alt={lang === 'cn' ? activeArticle.titleCn : activeArticle.titleEn}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>

          <div className="mt-10 space-y-6 text-base leading-[1.8] text-mineral-700">
            {(lang === 'cn' ? activeArticle.bodyCn : activeArticle.bodyEn).map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          {relatedProd && (
            <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-2xl border border-mineral-200 bg-white p-6 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <img
                  src={relatedProd.image}
                  alt={lang === 'cn' ? relatedProd.titleCn : relatedProd.titleEn}
                  className="h-16 w-16 rounded-lg border border-mineral-100 bg-white object-contain p-1"
                />
                <div>
                  <div className="text-xs font-semibold text-goke-700">
                    {lang === 'cn' ? '本文关联核心装备' : 'Featured Equipment in This Report'}
                  </div>
                  <div className="font-display text-lg font-bold text-canopy-900">
                    {lang === 'cn' ? relatedProd.titleCn : relatedProd.titleEn}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'product-detail', slug: relatedProd.slug })}
                className="btn-press inline-flex shrink-0 items-center gap-1.5 rounded-full bg-canopy-900 px-5 py-2.5 text-xs font-bold text-white hover:bg-canopy-800"
              >
                <span>{lang === 'cn' ? '查看产品详情' : 'Inspect Equipment'}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-goke-300" />
              </button>
            </div>
          )}
        </article>
      </div>
    )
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
            <span className="text-goke-300">{lang === 'cn' ? '洞察资讯' : 'Insights'}</span>
          </div>
          <h1 className="font-display-tight mt-3 text-3xl font-extrabold sm:text-4xl lg:text-5xl">
            {lang === 'cn' ? '全球展会动态与农牧工程洞察' : 'Global Exhibitions & Technical Insights'}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#B5C4B9]">
            {lang === 'cn'
              ? '汇聚国科诚泰在国际畜牧大展、重大科技创新成果及智慧牧场 AIoT 一线交付中的深度思考。'
              : 'Field reports, exhibition dispatches, innovation milestones, and engineering briefs authored by the GOKE team.'}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-8xl px-4 py-14 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {INSIGHT_ARTICLES.map((art) => (
            <article
              key={art.id}
              onClick={() => setReadingId(art.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && setReadingId(art.id)}
              className="hover-lift group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-mineral-200 bg-white"
            >
              <div className="aspect-[16/9] overflow-hidden bg-canopy-950">
                <img
                  src={art.image}
                  alt={lang === 'cn' ? art.titleCn : art.titleEn}
                  className="hover-img-zoom h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="flex items-center justify-between text-xs text-mineral-500">
                  <span className="font-bold text-goke-700">
                    {lang === 'cn' ? art.tagCn : art.tagEn}
                  </span>
                  <span className="font-mono">{art.date}</span>
                </div>
                <h2 className="font-display-tight mt-3 text-xl font-extrabold leading-snug text-canopy-900 group-hover:text-goke-600 sm:text-2xl">
                  {lang === 'cn' ? art.titleCn : art.titleEn}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-mineral-600">
                  {lang === 'cn' ? art.excerptCn : art.excerptEn}
                </p>
                <div className="mt-auto flex items-center justify-between pt-6 text-xs font-bold text-canopy-900">
                  <span>{lang === 'cn' ? '站内阅读全文' : 'Read Full Article'}</span>
                  <ArrowUpRight className="hover-arrow h-4 w-4 text-goke-600" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

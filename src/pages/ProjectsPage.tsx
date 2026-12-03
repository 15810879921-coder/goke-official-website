import React, { useEffect, useState } from 'react'
import { ArrowUpRight, MapPin } from 'lucide-react'
import type { Lang, Product, RouteState } from '../types'
import { CASE_STUDIES } from '../data/editorial'

interface ProjectsPageProps {
  lang: Lang
  products: Product[]
  selectedId?: string
  onNavigate: (next: RouteState) => void
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  lang,
  products,
  selectedId,
  onNavigate,
}) => {
  const [activeId, setActiveId] = useState(selectedId || CASE_STUDIES[0].id)

  useEffect(() => {
    if (selectedId && CASE_STUDIES.some((c) => c.id === selectedId)) {
      setActiveId(selectedId)
    }
  }, [selectedId])

  const activeCase = CASE_STUDIES.find((c) => c.id === activeId) || CASE_STUDIES[0]

  return (
    <div className="min-h-screen bg-mineral-50 pt-[74px]">
      <section className="bg-canopy-900 py-14 text-white lg:py-16">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-10">
          <div className="text-xs font-semibold text-[#8FA395]">
            <button type="button" onClick={() => onNavigate({ page: 'home' })} className="hover:text-white">
              {lang === 'cn' ? '首页' : 'Home'}
            </button>
            <span className="mx-2">/</span>
            <span className="text-goke-300">{lang === 'cn' ? '标杆案例' : 'Project Cases'}</span>
          </div>
          <h1 className="font-display-tight mt-3 text-3xl font-extrabold sm:text-4xl lg:text-5xl">
            {lang === 'cn' ? '万头牧场与智慧农牧标杆工程' : 'Proven Mega-Farm Engineering Cases'}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#B5C4B9]">
            {lang === 'cn'
              ? '深度呈现国科诚泰在大型 TMR 中央厨房、无人推料机器人集群、老场模块化改造与绿色环保工程领域的真实落地实践。'
              : 'Documented commercial deployments across automated TMR feed kitchens, autonomous robotics fleets, modular retrofits, and circular environmental engineering.'}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-8xl px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
        {/* Case Selector Strip */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {CASE_STUDIES.map((cs) => {
            const active = cs.id === activeCase.id
            return (
              <button
                key={cs.id}
                type="button"
                onClick={() => setActiveId(cs.id)}
                className={`rounded-xl border p-4 text-left transition-[background-color,border-color,color] duration-200 ${
                  active
                    ? 'border-canopy-900 bg-canopy-900 text-white shadow-md'
                    : 'border-mineral-200 bg-white text-canopy-900 hover:border-goke-500/70'
                }`}
              >
                <div className={`text-[11px] font-bold ${active ? 'text-goke-300' : 'text-goke-700'}`}>
                  {lang === 'cn' ? cs.sectorCn : cs.sectorEn} · {cs.year}
                </div>
                <div className="mt-1.5 line-clamp-2 text-sm font-bold leading-snug">
                  {lang === 'cn' ? cs.titleCn : cs.titleEn}
                </div>
              </button>
            )
          })}
        </div>

        {/* Selected Case Full Editorial View */}
        <article
          key={activeCase.id}
          className="studio-swap mt-8 overflow-hidden rounded-2xl border border-mineral-200 bg-white"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="relative aspect-[16/10] bg-canopy-950 lg:col-span-7 lg:aspect-auto lg:min-h-[460px]">
              <img
                src={activeCase.image}
                alt={lang === 'cn' ? activeCase.titleCn : activeCase.titleEn}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-5">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-goke-700">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>{lang === 'cn' ? activeCase.locationCn : activeCase.locationEn}</span>
                  <span>·</span>
                  <span className="font-mono">{activeCase.year}</span>
                </div>

                <h2 className="font-display-tight mt-3 text-2xl font-extrabold leading-tight text-canopy-900 sm:text-3xl">
                  {lang === 'cn' ? activeCase.titleCn : activeCase.titleEn}
                </h2>

                <p className="mt-4 text-sm leading-relaxed text-mineral-600">
                  {lang === 'cn' ? activeCase.summaryCn : activeCase.summaryEn}
                </p>

                <div className="mt-6 grid grid-cols-3 gap-3 border-y border-mineral-200 py-5">
                  {activeCase.metrics.map((m, i) => (
                    <div key={i}>
                      <div className="font-display tabular-nums text-xl font-extrabold text-canopy-900">
                        {m.value}
                      </div>
                      <div className="mt-0.5 text-[11.5px] text-mineral-500">
                        {lang === 'cn' ? m.labelCn : m.labelEn}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 space-y-4 text-sm">
                  <div>
                    <h3 className="font-bold text-canopy-900">
                      {lang === 'cn' ? '牧场痛点与工况挑战' : 'Operational Challenge'}
                    </h3>
                    <p className="mt-1 leading-relaxed text-mineral-600">
                      {lang === 'cn' ? activeCase.challengeCn : activeCase.challengeEn}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-bold text-canopy-900">
                      {lang === 'cn' ? '国科集成交付方案' : 'GOKE Engineered Solution'}
                    </h3>
                    <p className="mt-1 leading-relaxed text-mineral-600">
                      {lang === 'cn' ? activeCase.solutionCn : activeCase.solutionEn}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-mineral-100 pt-6">
                <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-mineral-500">
                  {lang === 'cn' ? '项目部署核心装备' : 'Deployed Equipment'}
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeCase.equipmentSlugs.map((slug) => {
                    const p = products.find((item) => item.slug === slug)
                    if (!p) return null
                    return (
                      <button
                        key={slug}
                        type="button"
                        onClick={() => onNavigate({ page: 'product-detail', slug })}
                        className="btn-press group inline-flex items-center gap-1.5 rounded-full border border-mineral-300 bg-mineral-50 px-3.5 py-2 text-xs font-bold text-canopy-900 hover:border-canopy-900 hover:bg-canopy-900 hover:text-white"
                      >
                        <span>{lang === 'cn' ? p.titleCn : p.titleEn}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-goke-600 group-hover:text-goke-300" />
                      </button>
                    )
                  })}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onNavigate({
                      page: 'contact',
                      product: lang === 'cn' ? activeCase.titleCn : activeCase.titleEn,
                    })
                  }
                  className="btn-press mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-goke-400 px-6 py-3.5 text-sm font-bold text-canopy-950 hover:bg-goke-300"
                >
                  <span>{lang === 'cn' ? '咨询同款规模牧场解决方案' : 'Discuss a Similar Farm Project'}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </article>
      </section>
    </div>
  )
}

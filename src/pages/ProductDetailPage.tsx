import React, { useEffect, useState } from 'react'
import { ArrowLeft, ArrowUpRight, CheckCircle2, Download, Maximize2, X } from 'lucide-react'
import type { Lang, Product, RouteState } from '../types'
import { UI_COPY } from '../data/editorial'
import { ProductCard } from '../components/ProductCard'

interface ProductDetailPageProps {
  lang: Lang
  product: Product
  allProducts: Product[]
  onNavigate: (next: RouteState) => void
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  lang,
  product,
  allProducts,
  onNavigate,
}) => {
  const copy = UI_COPY[lang].detail
  const gallery = product.gallery.length
    ? product.gallery
    : product.image
      ? [{ src: product.image, kind: 'studio' as const, alt: product.titleEn }]
      : []

  const [activeIdx, setActiveIdx] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)

  useEffect(() => {
    setActiveIdx(0)
    setLightboxOpen(false)
  }, [product.slug])

  const activeImg = gallery[activeIdx] || gallery[0]
  const title = lang === 'cn' ? product.titleCn : product.titleEn
  const lead = lang === 'cn' ? product.leadCn : product.leadEn
  const categoryLabel = lang === 'cn' ? product.categoryCn : product.categoryEn
  const metrics = lang === 'cn' ? product.metricsCn : product.metricsEn
  const blocks = lang === 'cn' ? product.blocksCn : product.blocksEn
  const tables = lang === 'cn' ? product.tablesCn : product.tablesEn

  const related = allProducts
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 4)

  return (
    <div className="min-h-screen bg-mineral-50 pt-[74px]">
      {/* Breadcrumb Strip */}
      <div className="border-b border-mineral-200 bg-white">
        <div className="mx-auto flex max-w-8xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-mineral-500">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'products', category: product.category })}
              className="inline-flex items-center gap-1.5 font-bold text-canopy-900 hover:text-goke-600"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{copy.backToProducts}</span>
            </button>
            <span>/</span>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'products', category: product.category })}
              className="hover:text-canopy-900"
            >
              {categoryLabel}
            </button>
            <span>/</span>
            <span className="truncate font-semibold text-canopy-900">{title}</span>
          </div>

          {product.modelCode && (
            <span className="rounded-full bg-mineral-100 px-3 py-1 font-mono text-xs font-bold text-canopy-900">
              {product.modelCode}
            </span>
          )}
        </div>
      </div>

      {/* Main Split Showcase */}
      <section className="mx-auto max-w-8xl px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Gallery Stage */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-mineral-200 bg-white">
              <div
                onClick={() => activeImg && setLightboxOpen(true)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && activeImg && setLightboxOpen(true)}
                className="group relative flex aspect-[4/3] cursor-zoom-in items-center justify-center bg-white p-6 sm:p-10"
              >
                {activeImg && (
                  <img
                    key={activeImg.src}
                    src={activeImg.src}
                    alt={title}
                    className="studio-swap max-h-full max-w-full object-contain"
                  />
                )}

                {activeImg && (
                  <div className="absolute left-4 top-4 flex items-center gap-2">
                    <span className="rounded-full bg-canopy-900 px-3 py-1 text-[11px] font-bold text-goke-300">
                      {activeImg.kind === 'studio' ? copy.studioView : copy.fieldView}
                    </span>
                  </div>
                )}

                <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-mineral-200 bg-white/90 px-3 py-1.5 text-[11px] font-semibold text-mineral-700 shadow-sm backdrop-blur-sm">
                  <Maximize2 className="h-3.5 w-3.5 text-goke-600" />
                  <span>{copy.zoomHint}</span>
                </span>
              </div>

              {gallery.length > 1 && (
                <div className="flex gap-2.5 overflow-x-auto border-t border-mineral-100 bg-mineral-50 p-4">
                  {gallery.map((item, idx) => (
                    <button
                      key={item.src}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      className={`relative h-16 w-20 shrink-0 overflow-hidden rounded-lg border-2 bg-white p-1 transition-[border-color] duration-150 ${
                        idx === activeIdx
                          ? 'border-goke-500'
                          : 'border-mineral-200 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={item.src}
                        alt={item.alt}
                        className="h-full w-full object-contain"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Summary & Conversion Panel */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-goke-400/20 px-3 py-1 text-xs font-bold text-canopy-900">
                  {categoryLabel}
                </span>
                {product.hasAiStudio && (
                  <span className="rounded-full bg-canopy-900 px-3 py-1 text-xs font-bold text-goke-300">
                    {lang === 'cn' ? '4K 商业棚拍旗舰' : 'Flagship Series'}
                  </span>
                )}
              </div>

              <h1 className="font-display-tight mt-4 text-3xl font-extrabold leading-tight text-canopy-900 sm:text-4xl">
                {title}
              </h1>

              {lead && (
                <p className="mt-4 text-base leading-relaxed text-mineral-600">{lead}</p>
              )}

              {/* Metrics Grid */}
              {metrics.length > 0 && (
                <div className="mt-7 grid grid-cols-2 gap-3">
                  {metrics.slice(0, 4).map((m, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-mineral-200 bg-white p-4"
                    >
                      <div className="font-display tabular-nums text-lg font-extrabold text-canopy-900">
                        {m.value}
                      </div>
                      <div className="mt-1 text-xs text-mineral-500">{m.label}</div>
                    </div>
                  ))}
                </div>
              )}

              {/* Action Buttons */}
              <div className="mt-8 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({
                      page: 'contact',
                      category: product.category,
                      product: title,
                    })
                  }
                  className="btn-press group inline-flex w-full items-center justify-center gap-2 rounded-full bg-goke-400 px-6 py-4 text-sm font-bold text-canopy-950 hover:bg-goke-300"
                >
                  <span>{copy.requestQuote}</span>
                  <ArrowUpRight className="hover-arrow h-4 w-4" />
                </button>

                <a
                  href="./downloads/GOKE-Farm-Integrated-Solutions.pdf"
                  download
                  className="btn-press inline-flex w-full items-center justify-center gap-2 rounded-full border border-mineral-300 bg-white px-6 py-3.5 text-sm font-bold text-canopy-900 hover:border-canopy-900"
                >
                  <Download className="h-4 w-4 text-goke-600" />
                  <span>{copy.downloadBrochure}</span>
                </a>
              </div>

              {/* Engineering Guarantee Strip */}
              <div className="mt-6 rounded-xl border border-mineral-200 bg-white p-4 text-xs text-mineral-600">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-goke-600" />
                  <span>
                    {lang === 'cn'
                      ? '支持按牧场规模定制配置方案、海外物流与原厂工程师现场安装调试服务。'
                      : 'Available with herd-scale customization, export crating, commissioning engineering, and genuine OEM spare parts supply.'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Engineering Description & Spec Tables */}
        {(blocks.length > 0 || tables.length > 0) && (
          <div className="mt-14 space-y-10">
            {blocks.length > 0 && (
              <div className="rounded-2xl border border-mineral-200 bg-white p-6 sm:p-10">
                <h2 className="font-display-tight text-2xl font-extrabold text-canopy-900">
                  {copy.overviewTitle}
                </h2>
                <div className="mt-6 max-w-4xl space-y-4 text-[15px] leading-relaxed text-mineral-700">
                  {blocks.map((blk, i) => (
                    <p key={i}>{blk.text}</p>
                  ))}
                </div>
              </div>
            )}

            {tables.length > 0 && (
              <div className="rounded-2xl border border-mineral-200 bg-white p-6 sm:p-10">
                <h2 className="font-display-tight text-2xl font-extrabold text-canopy-900">
                  {copy.specsTitle}
                </h2>
                <div className="mt-6 space-y-8">
                  {tables.map((tbl, tIdx) => (
                    <div key={tIdx}>
                      {tbl.caption && (
                        <h3 className="mb-3 text-sm font-bold text-mineral-600">{tbl.caption}</h3>
                      )}
                      <div className="overflow-x-auto rounded-xl border border-mineral-200">
                        <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                          {tbl.headers.length > 0 && (
                            <thead className="bg-canopy-900 text-xs font-bold uppercase tracking-wider text-white">
                              <tr>
                                {tbl.headers.map((h, hIdx) => (
                                  <th key={hIdx} className="px-4 py-3.5">
                                    {h}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                          )}
                          <tbody className="divide-y divide-mineral-200 bg-white tabular-nums">
                            {tbl.rows.map((row, rIdx) => (
                              <tr
                                key={rIdx}
                                className={rIdx % 2 === 1 ? 'bg-mineral-50/70' : 'bg-white'}
                              >
                                {row.map((cell, cIdx) => (
                                  <td
                                    key={cIdx}
                                    className={`px-4 py-3 ${
                                      cIdx === 0
                                        ? 'font-semibold text-canopy-900'
                                        : 'text-mineral-700'
                                    }`}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-16 border-t border-mineral-200 pt-14">
            <h2 className="font-display-tight text-2xl font-extrabold text-canopy-900">
              {copy.relatedTitle}
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((item) => (
                <ProductCard
                  key={item.slug}
                  product={item}
                  lang={lang}
                  onSelect={(slug) => onNavigate({ page: 'product-detail', slug })}
                />
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Fullscreen Image Lightbox */}
      {lightboxOpen && activeImg && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-canopy-950/92 p-4 backdrop-blur-sm"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close fullscreen preview"
            className="absolute right-5 top-5 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={activeImg.src}
            alt={title}
            onClick={(e) => e.stopPropagation()}
            className="panel-enter max-h-[88vh] max-w-[92vw] rounded-xl bg-white object-contain p-4 shadow-2xl"
          />
        </div>
      )}
    </div>
  )
}

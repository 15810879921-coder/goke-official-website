import React from 'react'
import { ArrowUpRight } from 'lucide-react'
import type { Lang, Product } from '../types'
import { UI_COPY } from '../data/editorial'

interface ProductCardProps {
  product: Product
  lang: Lang
  onSelect: (slug: string) => void
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, lang, onSelect }) => {
  const copy = UI_COPY[lang].products
  const title = lang === 'cn' ? product.titleCn : product.titleEn
  const lead = lang === 'cn' ? product.leadCn : product.leadEn
  const categoryLabel = lang === 'cn' ? product.categoryCn : product.categoryEn
  const metrics = (lang === 'cn' ? product.metricsCn : product.metricsEn).slice(0, 2)

  return (
    <article
      onClick={() => onSelect(product.slug)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect(product.slug)
        }
      }}
      role="button"
      tabIndex={0}
      className="hover-lift group flex h-full cursor-pointer flex-col overflow-hidden rounded-[14px] border border-mineral-200 bg-white text-left focus-visible:ring-2 focus-visible:ring-goke-500"
    >
      {/* Pure Studio White Image Canvas */}
      <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-white p-5">
        {product.image ? (
          <img
            src={product.image}
            alt={title}
            loading="lazy"
            className="hover-img-zoom h-full w-full object-contain"
          />
        ) : (
          <div className="text-xs text-mineral-400">GOKE Equipment</div>
        )}

        <div className="absolute left-3.5 top-3.5 flex items-center gap-1.5">
          {product.hasAiStudio && (
            <span className="rounded-full bg-canopy-900 px-2.5 py-1 text-[11px] font-bold tracking-wide text-goke-300">
              {copy.studioTag}
            </span>
          )}
          {product.isAccessory && (
            <span className="rounded-full bg-mineral-100 px-2.5 py-1 text-[11px] font-semibold text-mineral-600">
              {copy.accessoryTag}
            </span>
          )}
        </div>
      </div>

      {/* Metadata Body */}
      <div className="flex flex-1 flex-col border-t border-mineral-100 bg-mineral-50/55 p-5">
        <div className="flex items-center justify-between gap-2 text-[11.5px] font-semibold text-mineral-500">
          <span className="truncate">{categoryLabel}</span>
          {product.modelCode && (
            <span className="shrink-0 font-mono text-[11px] text-goke-700">{product.modelCode}</span>
          )}
        </div>

        <h3 className="font-display-tight mt-2 line-clamp-2 text-[17px] font-bold leading-snug text-canopy-900 group-hover:text-goke-600">
          {title}
        </h3>

        {lead && (
          <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-mineral-600">{lead}</p>
        )}

        {metrics.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {metrics.map((m, i) => (
              <span
                key={i}
                className="tabular-nums rounded-md border border-mineral-200 bg-white px-2 py-1 text-[11px] font-semibold text-mineral-700"
              >
                {m.value}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto flex items-center justify-between pt-5 text-xs font-bold text-canopy-900">
          <span>{lang === 'cn' ? '查看规格与实景' : 'View Specifications'}</span>
          <ArrowUpRight className="hover-arrow h-4 w-4 text-goke-600" />
        </div>
      </div>
    </article>
  )
}

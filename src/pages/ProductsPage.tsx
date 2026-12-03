import React, { useMemo, useState } from 'react'
import { Download, RotateCcw, Search, SlidersHorizontal, Sparkles } from 'lucide-react'
import type { Lang, Product, ProductCategory, RouteState } from '../types'
import { UI_COPY } from '../data/editorial'
import { ProductCard } from '../components/ProductCard'

interface ProductsPageProps {
  lang: Lang
  categories: ProductCategory[]
  products: Product[]
  initialCategory?: string
  initialQuery?: string
  onNavigate: (next: RouteState) => void
}

const PAGE_SIZE = 24

export const ProductsPage: React.FC<ProductsPageProps> = ({
  lang,
  categories,
  products,
  initialCategory = 'all',
  initialQuery = '',
  onNavigate,
}) => {
  const copy = UI_COPY[lang].products
  const [selectedCategory, setSelectedCategory] = useState(initialCategory || 'all')
  const [query, setQuery] = useState(initialQuery || '')
  const [flagshipOnly, setFlagshipOnly] = useState(false)
  const [hideAccessories, setHideAccessories] = useState(initialCategory !== 'accessories')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  // Keep synced when navigating from Navbar mega-menu category links
  React.useEffect(() => {
    setSelectedCategory(initialCategory || 'all')
    if (initialCategory === 'accessories') {
      setHideAccessories(false)
    }
    setVisibleCount(PAGE_SIZE)
  }, [initialCategory])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return products.filter((p) => {
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false
      if (flagshipOnly && !p.hasAiStudio) return false
      if (hideAccessories && selectedCategory !== 'accessories' && p.isAccessory) return false
      if (q) {
        const hay = `${p.titleEn} ${p.titleCn} ${p.modelCode} ${p.categoryEn} ${p.categoryCn} ${p.leadEn} ${p.leadCn}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [products, selectedCategory, query, flagshipOnly, hideAccessories])

  const visibleItems = filtered.slice(0, visibleCount)
  const activeCatObj = categories.find((c) => c.id === selectedCategory)

  const resetFilters = () => {
    setSelectedCategory('all')
    setQuery('')
    setFlagshipOnly(false)
    setHideAccessories(false)
    setVisibleCount(PAGE_SIZE)
  }

  return (
    <div className="min-h-screen bg-mineral-50 pt-[74px]">
      {/* Page Header Band */}
      <section className="bg-canopy-900 py-14 text-white lg:py-16">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="text-xs font-semibold text-[#8FA395]">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'home' })}
                  className="hover:text-white"
                >
                  {lang === 'cn' ? '首页' : 'Home'}
                </button>
                <span className="mx-2">/</span>
                <span className="text-goke-300">{lang === 'cn' ? '产品中心' : 'Products'}</span>
              </div>
              <h1 className="font-display-tight mt-3 text-3xl font-extrabold sm:text-4xl lg:text-5xl">
                {activeCatObj
                  ? lang === 'cn'
                    ? activeCatObj.cn
                    : activeCatObj.en
                  : copy.title}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-[#B5C4B9]">
                {activeCatObj
                  ? lang === 'cn'
                    ? activeCatObj.descCn
                    : activeCatObj.descEn
                  : copy.subtitle}
              </p>
            </div>

            <a
              href="./downloads/GOKE-Farm-Integrated-Solutions.pdf"
              download
              className="btn-press inline-flex shrink-0 items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-xs font-bold text-white hover:bg-white/15"
            >
              <Download className="h-4 w-4 text-goke-300" />
              <span>{lang === 'cn' ? '下载 2026 综合产品画册 (PDF)' : 'Download Full Brochure (PDF)'}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Filter & Search Toolbar */}
      <section className="sticky top-[74px] z-30 border-b border-mineral-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto max-w-8xl px-4 py-4 sm:px-6 lg:px-10">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            {/* Search Input */}
            <div className="relative flex-1 lg:max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-mineral-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setVisibleCount(PAGE_SIZE)
                }}
                placeholder={copy.searchPlaceholder}
                className="w-full rounded-full border border-mineral-300 bg-mineral-50 py-2.5 pl-10 pr-4 text-sm text-canopy-900 placeholder:text-mineral-400 focus:border-goke-500 focus:bg-white focus:outline-none"
              />
            </div>

            {/* Quick Mode Toggles */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setFlagshipOnly((v) => !v)
                  setVisibleCount(PAGE_SIZE)
                }}
                className={`btn-press inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-bold ${
                  flagshipOnly
                    ? 'border-canopy-900 bg-canopy-900 text-goke-300'
                    : 'border-mineral-200 bg-white text-mineral-700 hover:border-mineral-300'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>{copy.flagshipOnly}</span>
              </button>

              {selectedCategory !== 'accessories' && (
                <button
                  type="button"
                  onClick={() => {
                    setHideAccessories((v) => !v)
                    setVisibleCount(PAGE_SIZE)
                  }}
                  className={`btn-press inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-bold ${
                    hideAccessories
                      ? 'border-goke-600 bg-goke-400/20 text-canopy-900'
                      : 'border-mineral-200 bg-white text-mineral-700 hover:border-mineral-300'
                  }`}
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  <span>{copy.hideAccessories}</span>
                </button>
              )}

              <span className="ml-auto font-mono tabular-nums text-xs font-medium text-mineral-500 lg:ml-2">
                {copy.showingCount(visibleItems.length, filtered.length)}
              </span>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all')
                setVisibleCount(PAGE_SIZE)
              }}
              className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-bold transition-[background-color,color] duration-150 ${
                selectedCategory === 'all'
                  ? 'bg-canopy-900 text-white'
                  : 'bg-mineral-100 text-mineral-700 hover:bg-mineral-200'
              }`}
            >
              {copy.allCategories} ({products.length})
            </button>
            {categories.map((cat) => {
              const count = products.filter((p) => p.category === cat.id).length
              const active = selectedCategory === cat.id
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat.id)
                    if (cat.id === 'accessories') setHideAccessories(false)
                    setVisibleCount(PAGE_SIZE)
                  }}
                  className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-bold transition-[background-color,color] duration-150 ${
                    active
                      ? 'bg-canopy-900 text-white'
                      : 'bg-mineral-100 text-mineral-700 hover:bg-mineral-200'
                  }`}
                >
                  {lang === 'cn' ? cat.cn : cat.en} ({count})
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="mx-auto max-w-8xl px-4 py-12 sm:px-6 lg:px-10">
        {visibleItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-mineral-200 bg-white px-6 py-20 text-center">
            <h3 className="font-display text-xl font-bold text-canopy-900">{copy.emptyTitle}</h3>
            <p className="mt-2 max-w-md text-sm text-mineral-500">{copy.emptyDesc}</p>
            <button
              type="button"
              onClick={resetFilters}
              className="btn-press mt-6 inline-flex items-center gap-2 rounded-full bg-canopy-900 px-5 py-2.5 text-xs font-bold text-white hover:bg-canopy-800"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{copy.resetFilters}</span>
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {visibleItems.map((prod) => (
                <ProductCard
                  key={prod.slug}
                  product={prod}
                  lang={lang}
                  onSelect={(slug) => onNavigate({ page: 'product-detail', slug })}
                />
              ))}
            </div>

            {visibleCount < filtered.length && (
              <div className="mt-12 flex justify-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                  className="btn-press inline-flex items-center gap-2 rounded-full border border-canopy-900 bg-white px-7 py-3 text-sm font-bold text-canopy-900 hover:bg-canopy-900 hover:text-white"
                >
                  <span>{copy.loadMore}</span>
                  <span className="font-mono text-xs opacity-75">
                    ({filtered.length - visibleCount}+)
                  </span>
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  )
}

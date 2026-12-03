import React, { useEffect, useState } from 'react'
import { ArrowUpRight, ChevronDown, Download, Globe, Menu, X } from 'lucide-react'
import type { Lang, Product, ProductCategory, RouteState } from '../types'
import { UI_COPY } from '../data/editorial'

interface NavbarProps {
  lang: Lang
  route: RouteState
  categories: ProductCategory[]
  flagships: Product[]
  onToggleLang: () => void
  onNavigate: (next: RouteState) => void
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  route,
  categories,
  flagships,
  onToggleLang,
  onNavigate,
}) => {
  const [scrolled, setScrolled] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const copy = UI_COPY[lang].nav

  const isDarkHeroTop = route.page === 'home' && !scrolled && !megaOpen && !mobileOpen

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMegaOpen(false)
    setMobileOpen(false)
  }, [route.page, route.slug, route.category])

  const logoSrc = isDarkHeroTop
    ? lang === 'cn'
      ? './media/brand/logo_cn_dark.png'
      : './media/brand/logo_en_dark.png'
    : lang === 'cn'
      ? './media/brand/logo_cn_clean.png'
      : './media/brand/logo_en_clean.png'

  const coreCategories = categories.filter((c) => c.id !== 'accessories')

  const navLinkClass = (active: boolean) =>
    `relative py-2 text-[14px] font-semibold tracking-[-0.01em] transition-[color] duration-200 ${
      isDarkHeroTop
        ? active
          ? 'text-goke-300'
          : 'text-mineral-50/90 hover:text-white'
        : active
          ? 'text-goke-600'
          : 'text-mineral-700 hover:text-canopy-900'
    }`

  return (
    <header
      onMouseLeave={() => setMegaOpen(false)}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ${
        isDarkHeroTop
          ? 'bg-gradient-to-b from-canopy-950/85 to-transparent border-b border-white/10'
          : 'bg-white/95 backdrop-blur-md border-b border-mineral-200 shadow-[0_6px_28px_rgba(11,22,16,0.06)]'
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-8xl items-center justify-between px-4 sm:px-6 lg:px-10">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => onNavigate({ page: 'home' })}
          aria-label={lang === 'cn' ? '国科农牧首页' : 'GOKE Home'}
          className="flex shrink-0 items-center focus-visible:rounded-md"
        >
          <img
            src={logoSrc}
            alt="GOKE"
            className="h-9 w-auto object-contain sm:h-10"
          />
        </button>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            className={navLinkClass(route.page === 'home')}
          >
            {copy.home}
          </button>

          <div
            className="relative"
            onMouseEnter={() => setMegaOpen(true)}
          >
            <button
              type="button"
              onClick={() => onNavigate({ page: 'products' })}
              className={`${navLinkClass(route.page === 'products' || route.page === 'product-detail')} inline-flex items-center gap-1`}
              aria-expanded={megaOpen}
            >
              {copy.products}
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${megaOpen ? 'rotate-180' : ''}`}
              />
            </button>
          </div>

          <button
            type="button"
            onClick={() => onNavigate({ page: 'projects' })}
            className={navLinkClass(route.page === 'projects')}
          >
            {copy.projects}
          </button>

          <button
            type="button"
            onClick={() => onNavigate({ page: 'insights' })}
            className={navLinkClass(route.page === 'insights')}
          >
            {copy.insights}
          </button>

          <button
            type="button"
            onClick={() => onNavigate({ page: 'about' })}
            className={navLinkClass(route.page === 'about')}
          >
            {copy.about}
          </button>

          <button
            type="button"
            onClick={() => onNavigate({ page: 'contact' })}
            className={navLinkClass(route.page === 'contact')}
          >
            {copy.contact}
          </button>
        </nav>

        {/* Desktop Right Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={onToggleLang}
            className={`btn-press inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold tracking-wide ${
              isDarkHeroTop
                ? 'border-white/25 bg-white/10 text-white hover:bg-white/20'
                : 'border-mineral-200 bg-mineral-50 text-mineral-700 hover:border-mineral-300 hover:text-canopy-900'
            }`}
            aria-label="Switch language"
          >
            <Globe className="h-3.5 w-3.5 text-goke-500" />
            <span>{lang === 'en' ? 'EN / 中文' : '中文 / EN'}</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate({ page: 'contact' })}
            className="btn-press group inline-flex items-center gap-1.5 rounded-full bg-goke-400 px-5 py-2.5 text-[13.5px] font-bold text-canopy-950 hover:bg-goke-300"
          >
            <span>{copy.quote}</span>
            <ArrowUpRight className="hover-arrow h-4 w-4" />
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={onToggleLang}
            className={`btn-press inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-semibold ${
              isDarkHeroTop
                ? 'border-white/25 bg-white/10 text-white'
                : 'border-mineral-200 bg-mineral-50 text-mineral-800'
            }`}
          >
            <Globe className="h-3.5 w-3.5 text-goke-500" />
            <span>{lang === 'en' ? '中文' : 'EN'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={mobileOpen}
            className={`btn-press inline-flex h-10 w-10 items-center justify-center rounded-full border ${
              isDarkHeroTop
                ? 'border-white/25 bg-white/10 text-white'
                : 'border-mineral-200 bg-white text-canopy-900'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Desktop Products Mega Menu */}
      {megaOpen && (
        <div className="panel-enter hidden border-t border-mineral-200 bg-white shadow-[0_24px_56px_rgba(11,22,16,0.12)] lg:block">
          <div className="mx-auto grid max-w-8xl grid-cols-12 gap-8 px-10 py-8">
            <div className="col-span-7">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-mineral-500">
                  {lang === 'cn' ? '装备与解决方案矩阵' : 'Equipment & System Lines'}
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'products' })}
                  className="group inline-flex items-center gap-1 text-xs font-bold text-goke-600 hover:text-canopy-900"
                >
                  <span>{copy.allEquipment}</span>
                  <ArrowUpRight className="hover-arrow h-3.5 w-3.5" />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {coreCategories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => onNavigate({ page: 'products', category: cat.id })}
                    className="group rounded-xl border border-mineral-200/80 bg-mineral-50/70 p-3.5 text-left transition-[background-color,border-color] duration-200 hover:border-goke-500/60 hover:bg-white"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-canopy-900 group-hover:text-goke-600">
                        {lang === 'cn' ? cat.cn : cat.en}
                      </span>
                      <ArrowUpRight className="hover-arrow h-3.5 w-3.5 text-mineral-400 group-hover:text-goke-600" />
                    </div>
                    <p className="mt-1 line-clamp-1 text-xs text-mineral-500">
                      {lang === 'cn' ? cat.descCn : cat.descEn}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div className="col-span-5 border-l border-mineral-200 pl-8">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-mineral-500">
                  {copy.flagshipBadge}
                </span>
                <a
                  href="./downloads/GOKE-Farm-Integrated-Solutions.pdf"
                  download
                  className="inline-flex items-center gap-1 text-xs font-semibold text-mineral-600 hover:text-canopy-900"
                >
                  <Download className="h-3.5 w-3.5 text-goke-600" />
                  <span>{copy.brochure}</span>
                </a>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {flagships.slice(0, 4).map((item) => (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => onNavigate({ page: 'product-detail', slug: item.slug })}
                    className="group flex flex-col overflow-hidden rounded-xl border border-mineral-200 bg-white text-left transition-[border-color] duration-200 hover:border-goke-500"
                  >
                    <div className="flex h-24 items-center justify-center bg-white p-2">
                      <img
                        src={item.image}
                        alt={lang === 'cn' ? item.titleCn : item.titleEn}
                        className="hover-img-zoom h-full w-full object-contain"
                      />
                    </div>
                    <div className="border-t border-mineral-100 bg-mineral-50 px-2.5 py-2">
                      <div className="line-clamp-1 text-xs font-bold text-canopy-900">
                        {lang === 'cn' ? item.titleCn : item.titleEn}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="panel-enter border-t border-mineral-200 bg-white px-5 pb-6 pt-4 shadow-xl lg:hidden">
          <div className="flex flex-col divide-y divide-mineral-100">
            {[
              { page: 'home' as const, label: copy.home },
              { page: 'products' as const, label: copy.products },
              { page: 'projects' as const, label: copy.projects },
              { page: 'insights' as const, label: copy.insights },
              { page: 'about' as const, label: copy.about },
              { page: 'contact' as const, label: copy.contact },
            ].map((item) => (
              <button
                key={item.page}
                type="button"
                onClick={() => onNavigate({ page: item.page })}
                className={`flex items-center justify-between py-3.5 text-left text-base font-semibold ${
                  route.page === item.page ? 'text-goke-600' : 'text-canopy-900'
                }`}
              >
                <span>{item.label}</span>
                <ArrowUpRight className="h-4 w-4 text-mineral-400" />
              </button>
            ))}
          </div>

          <div className="mt-5 grid grid-cols-1 gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'contact' })}
              className="btn-press inline-flex w-full items-center justify-center gap-2 rounded-full bg-goke-400 px-5 py-3 text-sm font-bold text-canopy-950"
            >
              <span>{copy.quote}</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <a
              href="./downloads/GOKE-Farm-Integrated-Solutions.pdf"
              download
              className="btn-press inline-flex w-full items-center justify-center gap-2 rounded-full border border-mineral-300 bg-mineral-50 px-5 py-3 text-sm font-semibold text-canopy-900"
            >
              <Download className="h-4 w-4 text-goke-600" />
              <span>{copy.brochure}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  )
}

import React, { useEffect, useMemo, useState } from 'react'
import rawCatalog from './data/catalog.json'
import type { CatalogData, Lang, RoutePage, RouteState } from './types'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { QuickContactDock } from './components/QuickContactDock'
import { HomePage } from './pages/HomePage'
import { ProductsPage } from './pages/ProductsPage'
import { ProductDetailPage } from './pages/ProductDetailPage'
import { ProjectsPage } from './pages/ProjectsPage'
import { InsightsPage } from './pages/InsightsPage'
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'

const catalog = rawCatalog as unknown as CatalogData

function parseHashRoute(): { lang: Lang; route: RouteState } {
  const hash = window.location.hash.replace(/^#\/?/, '')
  const [pathPart, searchPart] = hash.split('?')
  const params = new URLSearchParams(searchPart || '')
  const langParam = params.get('lang')
  const lang: Lang = langParam === 'cn' ? 'cn' : 'en'

  const segs = (pathPart || '').split('/').filter(Boolean)
  const first = (segs[0] || 'home') as RoutePage

  if (first === 'products' && segs[1]) {
    return { lang, route: { page: 'product-detail', slug: segs[1] } }
  }
  if (first === 'products') {
    return {
      lang,
      route: {
        page: 'products',
        category: params.get('category') || 'all',
        query: params.get('q') || '',
      },
    }
  }
  if (first === 'projects') {
    return { lang, route: { page: 'projects', slug: segs[1] } }
  }
  if (first === 'insights') {
    return { lang, route: { page: 'insights', slug: segs[1] } }
  }
  if (first === 'about') {
    return { lang, route: { page: 'about' } }
  }
  if (first === 'contact') {
    return {
      lang,
      route: {
        page: 'contact',
        category: params.get('category') || undefined,
        product: params.get('product') || undefined,
      },
    }
  }
  return { lang, route: { page: 'home' } }
}

function buildHash(lang: Lang, route: RouteState): string {
  const params = new URLSearchParams()
  if (lang === 'cn') params.set('lang', 'cn')

  let path = '/'
  if (route.page === 'products') {
    path = '/products'
    if (route.category && route.category !== 'all') params.set('category', route.category)
    if (route.query) params.set('q', route.query)
  } else if (route.page === 'product-detail' && route.slug) {
    path = `/products/${route.slug}`
  } else if (route.page === 'projects') {
    path = route.slug ? `/projects/${route.slug}` : '/projects'
  } else if (route.page === 'insights') {
    path = route.slug ? `/insights/${route.slug}` : '/insights'
  } else if (route.page === 'about') {
    path = '/about'
  } else if (route.page === 'contact') {
    path = '/contact'
    if (route.category) params.set('category', route.category)
    if (route.product) params.set('product', route.product)
  }

  const qs = params.toString()
  return `#${path}${qs ? `?${qs}` : ''}`
}

export function App() {
  const initial = useMemo(() => parseHashRoute(), [])
  const [lang, setLang] = useState<Lang>(initial.lang)
  const [route, setRoute] = useState<RouteState>(initial.route)
  const [wechatOpen, setWechatOpen] = useState(false)

  const flagships = useMemo(
    () => catalog.products.filter((p) => p.hasAiStudio || p.isFlagship).slice(0, 8),
    []
  )

  const navigate = (next: RouteState) => {
    setRoute(next)
    window.history.pushState(null, '', buildHash(lang, next))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const toggleLang = () => {
    const nextLang: Lang = lang === 'en' ? 'cn' : 'en'
    setLang(nextLang)
    window.history.replaceState(null, '', buildHash(nextLang, route))
  }

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashRoute()
      setLang(parsed.lang)
      setRoute(parsed.route)
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  // Dynamic clean SEO <title> with zero entity escaping bugs or wrong-language leaks
  useEffect(() => {
    document.documentElement.lang = lang === 'cn' ? 'zh-CN' : 'en'
    const mapEn: Record<RoutePage, string> = {
      home: 'GOKE | Autonomous Livestock Robotics & Automated TMR Feeding Systems',
      products: 'Equipment & Solutions Catalog (189 Products) | GOKE Agriculture',
      'product-detail': 'Equipment Specifications | GOKE Agriculture',
      projects: 'Mega-Farm Engineering Project Cases | GOKE Agriculture',
      insights: 'Global Exhibitions & Engineering Insights | GOKE Agriculture',
      about: 'About GOKE | Smart Agriculture & Livestock Robotics Since 2008',
      contact: 'Request Quotation & Engineering Support | GOKE Agriculture',
    }
    const mapCn: Record<RoutePage, string> = {
      home: '国科农牧 GOKE | 智慧农牧机器人与 TMR 中央厨房系统解决方案',
      products: '全系农牧装备与解决方案中心（189 款）| 国科农牧 GOKE',
      'product-detail': '装备技术规格详情 | 国科农牧 GOKE',
      projects: '万头牧场与智慧农牧标杆案例 | 国科农牧 GOKE',
      insights: '全球展会动态与农牧工程洞察 | 国科农牧 GOKE',
      about: '关于国科诚泰 | 国家级专精特新“小巨人”农牧装备企业',
      contact: '预约工程咨询与设备询价 | 国科农牧 GOKE',
    }

    if (route.page === 'product-detail' && route.slug) {
      const p = catalog.products.find((item) => item.slug === route.slug)
      if (p) {
        document.title =
          lang === 'cn' ? `${p.titleCn} | 国科农牧 GOKE` : `${p.titleEn} | GOKE Agriculture`
        return
      }
    }
    document.title = lang === 'cn' ? mapCn[route.page] : mapEn[route.page]
  }, [lang, route])

  const activeProduct =
    route.page === 'product-detail' && route.slug
      ? catalog.products.find((p) => p.slug === route.slug) || flagships[0]
      : null

  return (
    <div className="flex min-h-screen flex-col bg-mineral-50 text-mineral-900">
      <Navbar
        lang={lang}
        route={route}
        categories={catalog.categories}
        flagships={flagships}
        onToggleLang={toggleLang}
        onNavigate={navigate}
      />

      <main className="flex-1">
        {route.page === 'home' && (
          <HomePage
            lang={lang}
            brand={catalog.brand}
            categories={catalog.categories}
            products={catalog.products}
            flagships={flagships}
            onNavigate={navigate}
          />
        )}

        {route.page === 'products' && (
          <ProductsPage
            lang={lang}
            categories={catalog.categories}
            products={catalog.products}
            initialCategory={route.category}
            initialQuery={route.query}
            onNavigate={navigate}
          />
        )}

        {route.page === 'product-detail' && activeProduct && (
          <ProductDetailPage
            lang={lang}
            product={activeProduct}
            allProducts={catalog.products}
            onNavigate={navigate}
          />
        )}

        {route.page === 'projects' && (
          <ProjectsPage
            lang={lang}
            products={catalog.products}
            selectedId={route.slug}
            onNavigate={navigate}
          />
        )}

        {route.page === 'insights' && (
          <InsightsPage
            lang={lang}
            products={catalog.products}
            selectedId={route.slug}
            onNavigate={navigate}
          />
        )}

        {route.page === 'about' && (
          <AboutPage lang={lang} brand={catalog.brand} onNavigate={navigate} />
        )}

        {route.page === 'contact' && (
          <ContactPage
            lang={lang}
            brand={catalog.brand}
            categories={catalog.categories}
            initialCategory={route.category}
            initialProduct={route.product}
            onNavigate={navigate}
            onOpenWechat={() => setWechatOpen(true)}
          />
        )}
      </main>

      <Footer
        lang={lang}
        brand={catalog.brand}
        categories={catalog.categories}
        onNavigate={navigate}
        onOpenWechat={() => setWechatOpen(true)}
      />

      <QuickContactDock
        lang={lang}
        brand={catalog.brand}
        wechatModalOpen={wechatOpen}
        onSetWechatModalOpen={setWechatOpen}
        onNavigate={navigate}
      />
    </div>
  )
}

export default App

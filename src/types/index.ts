export type Lang = 'en' | 'cn'

export type RoutePage =
  | 'home'
  | 'products'
  | 'product-detail'
  | 'projects'
  | 'insights'
  | 'about'
  | 'contact'

export interface RouteState {
  page: RoutePage
  slug?: string
  category?: string
  product?: string
  query?: string
}

export interface ProductMetric {
  value: string
  label: string
}

export interface ProductGalleryItem {
  src: string
  kind: 'studio' | 'field'
  alt: string
}

export interface ProductTextBlock {
  type: string
  text: string
}

export interface ProductTable {
  caption: string
  headers: string[]
  rows: string[][]
}

export interface Product {
  slug: string
  category: string
  categoryEn: string
  categoryCn: string
  subCategoryEn: string
  subCategoryCn: string
  isFlagship: boolean
  hasAiStudio: boolean
  isAccessory: boolean
  modelCode: string
  titleEn: string
  titleCn: string
  leadEn: string
  leadCn: string
  image: string
  gallery: ProductGalleryItem[]
  metricsEn: ProductMetric[]
  metricsCn: ProductMetric[]
  blocksEn: ProductTextBlock[]
  blocksCn: ProductTextBlock[]
  tablesEn: ProductTable[]
  tablesCn: ProductTable[]
}

export interface ProductCategory {
  id: string
  cn: string
  en: string
  descCn: string
  descEn: string
}

export interface BrandInfo {
  nameCn: string
  shortNameCn: string
  nameEn: string
  shortNameEn: string
  website: string
  missionCn: string
  missionEn: string
  sloganCn: string
  sloganEn: string
  founded: string
  yearsExperience: string
  coverageCn: string
  coverageEn: string
  honorsCn: string[]
  honorsEn: string[]
  clientsCn: string[]
  clientsEn: string[]
  contact: {
    phone: string
    phoneIntl: string
    hotline: string
    mobile24h: string
    email: string
    wechat: string
    addressCn: string
    addressEn: string
    icp: string
  }
}

export interface CatalogData {
  categories: ProductCategory[]
  brand: BrandInfo
  products: Product[]
}

export interface CaseStudy {
  id: string
  year: string
  locationEn: string
  locationCn: string
  sectorEn: string
  sectorCn: string
  titleEn: string
  titleCn: string
  summaryEn: string
  summaryCn: string
  challengeEn: string
  challengeCn: string
  solutionEn: string
  solutionCn: string
  image: string
  metrics: { value: string; labelEn: string; labelCn: string }[]
  equipmentSlugs: string[]
}

export interface InsightArticle {
  id: string
  date: string
  tagEn: string
  tagCn: string
  readTimeEn: string
  readTimeCn: string
  titleEn: string
  titleCn: string
  excerptEn: string
  excerptCn: string
  image: string
  bodyEn: string[]
  bodyCn: string[]
  relatedSlug?: string
}

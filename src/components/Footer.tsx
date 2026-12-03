import React from 'react'
import { ArrowUpRight, Download, Mail, MapPin, MessageSquare, Phone } from 'lucide-react'
import type { BrandInfo, Lang, ProductCategory, RouteState } from '../types'

interface FooterProps {
  lang: Lang
  brand: BrandInfo
  categories: ProductCategory[]
  onNavigate: (next: RouteState) => void
  onOpenWechat: () => void
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  brand,
  categories,
  onNavigate,
  onOpenWechat,
}) => {
  const logoSrc = lang === 'cn' ? './media/brand/logo_cn_dark.png' : './media/brand/logo_en_dark.png'
  const coreCats = categories.filter((c) => c.id !== 'accessories')

  return (
    <footer className="bg-canopy-950 pb-24 text-mineral-50 md:pb-0">
      <div className="mx-auto max-w-8xl px-4 pb-12 pt-16 sm:px-6 lg:px-10 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-14 lg:grid-cols-12">
          {/* Brand Column — Transparent reversed logo, zero white box */}
          <div className="lg:col-span-4">
            <img
              src={logoSrc}
              alt={lang === 'cn' ? brand.shortNameCn : brand.shortNameEn}
              className="h-10 w-auto object-contain"
            />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#B5C4B9]">
              {lang === 'cn'
                ? '北京国科诚泰农牧设备有限公司深耕现代农牧装备二十余载，以智能农牧机器人、TMR 中央厨房、AIoT 智慧牧场与环保工程赋能全球规模化养殖升级。'
                : 'Beijing Goke Agriculture Machinery Co., Ltd. engineers autonomous livestock robotics, automated TMR feed kitchens, smart farm AIoT, and sustainable environmental systems worldwide.'}
            </p>
            <p className="mt-4 font-display text-sm font-semibold tracking-wide text-goke-300">
              {lang === 'cn' ? '为农业 · 为牧业 · 为食品' : 'For farm. For farmer. For food.'}
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href="./downloads/GOKE-Farm-Integrated-Solutions.pdf"
                download
                className="btn-press inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white hover:border-goke-400/60 hover:bg-white/10"
              >
                <Download className="h-3.5 w-3.5 text-goke-300" />
                <span>{lang === 'cn' ? '下载综合画册 PDF' : 'Solutions Brochure PDF'}</span>
              </a>
              <button
                type="button"
                onClick={onOpenWechat}
                className="btn-press inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white hover:border-goke-400/60 hover:bg-white/10"
              >
                <MessageSquare className="h-3.5 w-3.5 text-goke-300" />
                <span>{lang === 'cn' ? '官方微信：gokeagri' : 'WeChat: gokeagri'}</span>
              </button>
            </div>
          </div>

          {/* Equipment Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-goke-300">
              {lang === 'cn' ? '产品与系统' : 'Equipment Lines'}
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#B5C4B9]">
              {coreCats.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'products', category: cat.id })}
                    className="transition-[color] duration-150 hover:text-white"
                  >
                    {lang === 'cn' ? cat.cn : cat.en}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'products', category: 'accessories' })}
                  className="transition-[color] duration-150 hover:text-white"
                >
                  {lang === 'cn' ? '原厂精密备件库' : 'Genuine OEM Spare Parts'}
                </button>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-widest text-goke-300">
              {lang === 'cn' ? '走进国科' : 'Company'}
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#B5C4B9]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'projects' })}
                  className="transition-[color] duration-150 hover:text-white"
                >
                  {lang === 'cn' ? '万头牧场案例' : 'Project Cases'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'insights' })}
                  className="transition-[color] duration-150 hover:text-white"
                >
                  {lang === 'cn' ? '全球展会与洞察' : 'Global Insights'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'about' })}
                  className="transition-[color] duration-150 hover:text-white"
                >
                  {lang === 'cn' ? '企业简介与专利' : 'About & Patents'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'contact' })}
                  className="transition-[color] duration-150 hover:text-white"
                >
                  {lang === 'cn' ? '预约工程咨询' : 'Request Quotation'}
                </button>
              </li>
              <li className="pt-2">
                <a
                  href="https://www.yimu100.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-goke-300 hover:text-white"
                >
                  <span>{lang === 'cn' ? '易牧农牧电商平台' : 'EasyFarm Portal'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-goke-300">
              {lang === 'cn' ? '全球联络' : 'Global Desk'}
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm text-[#B5C4B9]">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-goke-400" />
                <div className="tabular-nums">
                  <a href="tel:+861056299299" className="block font-medium text-white hover:text-goke-300">
                    {brand.contact.phoneIntl}
                  </a>
                  <span className="text-xs text-[#8FA395]">
                    {lang === 'cn' ? `全国热线：${brand.contact.hotline}` : `Hotline: ${brand.contact.hotline}`}
                  </span>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-goke-400" />
                <a href={`mailto:${brand.contact.email}`} className="font-medium text-white hover:text-goke-300">
                  {brand.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-goke-400" />
                <span className="leading-relaxed">
                  {lang === 'cn' ? brand.contact.addressCn : brand.contact.addressEn}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-8 flex flex-col items-start justify-between gap-3 text-xs text-[#8FA395] sm:flex-row sm:items-center md:pr-44">
          <div>
            © 2008–2026{' '}
            {lang === 'cn'
              ? `${brand.nameCn} · ${brand.contact.icp}`
              : `${brand.nameEn} All rights reserved.`}
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <span>{lang === 'cn' ? '智慧饲喂' : 'Smart Feeding'}</span>
            <span>·</span>
            <span>{lang === 'cn' ? '农牧机器人' : 'Livestock Robotics'}</span>
            <span>·</span>
            <span>{lang === 'cn' ? '绿色循环牧场' : 'Circular Farms'}</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

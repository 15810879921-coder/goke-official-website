import React from 'react'
import { ArrowUpRight, Award, ExternalLink } from 'lucide-react'
import type { BrandInfo, Lang, RouteState } from '../types'
import { MILESTONES, PATENTS } from '../data/editorial'

interface AboutPageProps {
  lang: Lang
  brand: BrandInfo
  onNavigate: (next: RouteState) => void
}

export const AboutPage: React.FC<AboutPageProps> = ({ lang, brand, onNavigate }) => {
  const honors = lang === 'cn' ? brand.honorsCn : brand.honorsEn
  const clients = lang === 'cn' ? brand.clientsCn : brand.clientsEn

  return (
    <div className="min-h-screen bg-mineral-50 pt-[74px]">
      {/* Hero Banner */}
      <section className="bg-canopy-900 py-14 text-white lg:py-20">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-10">
          <div className="text-xs font-semibold text-[#8FA395]">
            <button type="button" onClick={() => onNavigate({ page: 'home' })} className="hover:text-white">
              {lang === 'cn' ? '首页' : 'Home'}
            </button>
            <span className="mx-2">/</span>
            <span className="text-goke-300">{lang === 'cn' ? '关于国科' : 'About GOKE'}</span>
          </div>
          <h1 className="font-display-tight mt-3 max-w-3xl text-3xl font-extrabold sm:text-4xl lg:text-5xl">
            {lang === 'cn'
              ? '二十余载专注农牧重工，定义现代智慧牧场中国力量。'
              : 'Engineering the Backbone of Modern Smart Livestock Operations Since 2008.'}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#B5C4B9]">
            {lang === 'cn'
              ? '北京国科诚泰农牧设备有限公司（GROUP GOKE）总部位于北京顺义 Max 泰达科技园，秉承“为农业、为牧业、为食品”的初心，向全球现代牧场提供从规划设计、核心装备、机器人集群到数智运维的一站式解决方案。'
              : 'Headquartered at Max Teda Technology Park in Beijing, Beijing Goke Agriculture Machinery Co., Ltd. (GROUP GOKE) unites heavy-duty feeding machinery, autonomous barn robotics, digital farm management, and circular environmental systems.'}
          </p>
        </div>
      </section>

      {/* Mission & Visual Split */}
      <section className="mx-auto max-w-8xl px-4 py-16 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="overflow-hidden rounded-2xl border border-mineral-200 bg-canopy-950 lg:col-span-7">
            <img
              src="./media/hero/hero-tmr-kitchen.jpg"
              alt="GOKE Engineering Architecture"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>

          <div className="space-y-6 lg:col-span-5">
            <h2 className="font-display-tight text-2xl font-extrabold text-canopy-900 sm:text-3xl">
              {lang === 'cn' ? '为农业 · 为牧业 · 为食品' : 'For Farm. For Farmer. For Food.'}
            </h2>
            <p className="text-sm leading-relaxed text-mineral-600">
              {lang === 'cn'
                ? '国科诚泰在全国建有多区域办事处与原厂备件配送网络，服务覆盖 30 余省市及海外多国，长期为伊利、蒙牛、光明、现代牧业、首农畜牧、圣牧高科、君乐宝等数千家规模化牧场提供装备保障与数智升级服务。'
                : 'Backed by regional offices and OEM parts distribution across 30+ Chinese provinces and expanding international markets, GOKE supports thousands of commercial dairy, beef, and sheep enterprises with turnkey engineering and 7×24 after-sales coverage.'}
            </p>

            <div className="space-y-3 rounded-2xl border border-mineral-200 bg-white p-5">
              {honors.map((h, i) => (
                <div key={i} className="flex items-start gap-2.5 text-sm font-semibold text-canopy-900">
                  <Award className="mt-0.5 h-4 w-4 shrink-0 text-goke-600" />
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Milestones Timeline */}
        <div className="mt-20 border-t border-mineral-200 pt-16">
          <h2 className="font-display-tight text-2xl font-extrabold text-canopy-900 sm:text-3xl">
            {lang === 'cn' ? '发展历程（2008–2026）' : 'Company Milestones (2008–2026)'}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-5">
            {MILESTONES.map((m) => (
              <div
                key={m.year}
                className="flex flex-col rounded-2xl border border-mineral-200 bg-white p-5"
              >
                <span className="font-mono text-lg font-extrabold text-goke-600">{m.year}</span>
                <h3 className="font-display-tight mt-2 text-base font-bold text-canopy-900">
                  {lang === 'cn' ? m.titleCn : m.titleEn}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-mineral-600">
                  {lang === 'cn' ? m.descCn : m.descEn}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Verified Patents */}
        <div className="mt-20 border-t border-mineral-200 pt-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display-tight text-2xl font-extrabold text-canopy-900 sm:text-3xl">
                {lang === 'cn' ? '部分已授权核心专利' : 'Selected Granted Patent Publications'}
              </h2>
              <p className="mt-2 text-sm text-mineral-600">
                {lang === 'cn'
                  ? '全部专利号均可直接通过 Google Patents 公开检索核验。'
                  : 'Published autonomous robotics and TMR feeding patents directly verifiable via Google Patents.'}
              </p>
            </div>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PATENTS.map((p) => (
              <a
                key={p.code}
                href={p.url}
                target="_blank"
                rel="noreferrer"
                className="hover-lift group flex flex-col justify-between rounded-2xl border border-mineral-200 bg-white p-5 hover:border-goke-500"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="font-bold text-goke-700">{p.code}</span>
                    <span className="text-mineral-400">{p.year}</span>
                  </div>
                  <div className="mt-2 text-xs font-semibold text-mineral-500">
                    {lang === 'cn' ? p.typeCn : p.typeEn}
                  </div>
                  <h3 className="font-display-tight mt-2 text-sm font-bold leading-snug text-canopy-900 group-hover:text-goke-600">
                    {lang === 'cn' ? p.titleCn : p.titleEn}
                  </h3>
                </div>
                <div className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-canopy-900">
                  <span>Google Patents</span>
                  <ExternalLink className="h-3.5 w-3.5 text-goke-600" />
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Clients & Ecosystem */}
        <div className="mt-20 rounded-2xl bg-canopy-900 p-8 text-white sm:p-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <h2 className="font-display-tight text-2xl font-extrabold sm:text-3xl">
                {lang === 'cn' ? '携手头部乳业与集团牧场共创价值' : 'Serving China’s Foremost Dairy & Livestock Groups'}
              </h2>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {clients.map((c) => (
                  <span
                    key={c}
                    className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold text-[#E1ECE4]"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate({ page: 'contact' })}
              className="btn-press inline-flex shrink-0 items-center gap-2 rounded-full bg-goke-400 px-6 py-3.5 text-sm font-bold text-canopy-950 hover:bg-goke-300"
            >
              <span>{lang === 'cn' ? '联系北京总部团队' : 'Contact Beijing HQ'}</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

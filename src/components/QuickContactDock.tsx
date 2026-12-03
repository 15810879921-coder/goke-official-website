import React, { useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail, MessageSquare, Phone, X } from 'lucide-react'
import type { BrandInfo, Lang, RouteState } from '../types'

interface QuickContactDockProps {
  lang: Lang
  brand: BrandInfo
  wechatModalOpen: boolean
  onSetWechatModalOpen: (open: boolean) => void
  onNavigate: (next: RouteState) => void
}

export const QuickContactDock: React.FC<QuickContactDockProps> = ({
  lang,
  brand,
  wechatModalOpen,
  onSetWechatModalOpen,
  onNavigate,
}) => {
  const [dockOpen, setDockOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [showDock, setShowDock] = useState(false)

  React.useEffect(() => {
    const onScroll = () => setShowDock(window.scrollY > 340)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const copyWechat = async () => {
    try {
      await navigator.clipboard.writeText(brand.contact.wechat)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <>
      {/* Desktop Unobtrusive Bottom-Right Dock (Reveals after hero so switcher bar stays completely unobstructed) */}
      <div
        className={`fixed bottom-6 right-6 z-40 hidden flex-col items-end gap-3 transition-[opacity,transform] duration-300 md:flex ${
          showDock || dockOpen
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-3 opacity-0'
        }`}
      >
        {dockOpen && (
          <div className="panel-enter w-72 rounded-2xl border border-mineral-200 bg-white p-4 shadow-[0_20px_50px_rgba(11,22,16,0.16)]">
            <div className="flex items-center justify-between border-b border-mineral-100 pb-3">
              <div>
                <div className="text-sm font-bold text-canopy-900">
                  {lang === 'cn' ? '国科工程直连' : 'GOKE Direct Desk'}
                </div>
                <div className="text-xs text-mineral-500">
                  {lang === 'cn' ? '7×24 小时海内外技术响应' : '24/7 Global Engineering Support'}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDockOpen(false)}
                aria-label="Close quick contact"
                className="rounded-full p-1 text-mineral-400 hover:bg-mineral-100 hover:text-canopy-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-3 space-y-2">
              <a
                href="tel:+861056299299"
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-canopy-900 transition-[background-color] duration-150 hover:bg-mineral-50"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-mineral-100 text-goke-600">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-xs text-mineral-500">{lang === 'cn' ? '总机热线' : 'Telephone'}</div>
                  <div className="tabular-nums font-semibold">{brand.contact.phoneIntl}</div>
                </div>
              </a>

              <a
                href={`mailto:${brand.contact.email}`}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-canopy-900 transition-[background-color] duration-150 hover:bg-mineral-50"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-mineral-100 text-goke-600">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-xs text-mineral-500">{lang === 'cn' ? '商务邮箱' : 'Email'}</div>
                  <div className="font-semibold">{brand.contact.email}</div>
                </div>
              </a>

              <button
                type="button"
                onClick={() => {
                  setDockOpen(false)
                  onSetWechatModalOpen(true)
                }}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-canopy-900 transition-[background-color] duration-150 hover:bg-mineral-50"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-mineral-100 text-goke-600">
                  <MessageSquare className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-xs text-mineral-500">{lang === 'cn' ? '官方微信' : 'WeChat Official'}</div>
                  <div className="font-semibold">ID: {brand.contact.wechat}</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  setDockOpen(false)
                  onNavigate({ page: 'contact' })
                }}
                className="btn-press mt-2 flex w-full items-center justify-center gap-1.5 rounded-xl bg-canopy-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-canopy-800"
              >
                <span>{lang === 'cn' ? '提交在线项目咨询单' : 'Open Quotation Form'}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-goke-300" />
              </button>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setDockOpen((v) => !v)}
          className="btn-press inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-canopy-900 px-4 py-3 text-sm font-semibold text-white shadow-[0_12px_32px_rgba(7,15,11,0.28)] hover:bg-canopy-800"
          aria-expanded={dockOpen}
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-goke-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-goke-400" />
          </span>
          <span>{lang === 'cn' ? '咨询顾问' : 'Quick Connect'}</span>
        </button>
      </div>

      {/* Mobile Bottom Sticky Bar (Zero text overlap on 390px screens!) */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-mineral-200 bg-white/95 px-4 py-2.5 backdrop-blur-md md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onSetWechatModalOpen(true)}
            className="btn-press inline-flex items-center justify-center gap-1.5 rounded-full border border-mineral-300 bg-mineral-50 px-3 py-2.5 text-xs font-bold text-canopy-900"
          >
            <MessageSquare className="h-3.5 w-3.5 text-goke-600" />
            <span>{lang === 'cn' ? '微信 / 电话直连' : 'WeChat & Call'}</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'contact' })}
            className="btn-press inline-flex items-center justify-center gap-1.5 rounded-full bg-goke-400 px-3 py-2.5 text-xs font-bold text-canopy-950"
          >
            <span>{lang === 'cn' ? '获取方案报价' : 'Get a Quote'}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* WeChat & Direct Contact Modal (Real crisp QR card, zero broken empty <img>!) */}
      {wechatModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-canopy-950/70 p-4 backdrop-blur-sm"
          onClick={() => onSetWechatModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Connect with GOKE on WeChat"
        >
          <div
            className="panel-enter w-full max-w-sm rounded-2xl border border-mineral-200 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-display text-xl font-bold text-canopy-900">
                  {lang === 'cn' ? '连接国科农牧官方微信' : 'Connect on WeChat'}
                </h3>
                <p className="mt-1 text-xs text-mineral-500">
                  {lang === 'cn'
                    ? '扫码访问官方门户或搜索微信号关注国科农牧'
                    : 'Scan to open GOKE portal or search official WeChat ID'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSetWechatModalOpen(false)}
                aria-label="Close modal"
                className="rounded-full p-1.5 text-mineral-400 hover:bg-mineral-100 hover:text-canopy-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 flex flex-col items-center rounded-xl border border-mineral-200 bg-mineral-50 p-5">
              <img
                src="./media/brand/goke-qr.png"
                alt="GOKE Official QR Code"
                className="h-44 w-44 rounded-lg bg-white p-2 shadow-sm"
              />
              <div className="mt-3 flex items-center gap-2">
                <span className="font-mono text-sm font-semibold text-canopy-900">
                  ID: {brand.contact.wechat}
                </span>
                <button
                  type="button"
                  onClick={copyWechat}
                  className="btn-press inline-flex items-center gap-1 rounded-full bg-canopy-900 px-3 py-1 text-xs font-semibold text-white hover:bg-canopy-800"
                >
                  {copied ? <Check className="h-3 w-3 text-goke-300" /> : <Copy className="h-3 w-3" />}
                  <span>{copied ? (lang === 'cn' ? '已复制' : 'Copied') : (lang === 'cn' ? '复制微信号' : 'Copy ID')}</span>
                </button>
              </div>
            </div>

            <div className="mt-4 space-y-2 border-t border-mineral-100 pt-4 text-xs text-mineral-600">
              <div className="flex items-center justify-between">
                <span>{lang === 'cn' ? '国际总机' : 'Telephone'}</span>
                <a href="tel:+861056299299" className="tabular-nums font-semibold text-canopy-900">
                  {brand.contact.phoneIntl}
                </a>
              </div>
              <div className="flex items-center justify-between">
                <span>{lang === 'cn' ? '全国热线' : 'Hotline'}</span>
                <span className="tabular-nums font-semibold text-canopy-900">{brand.contact.hotline}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>{lang === 'cn' ? '官方邮箱' : 'Email'}</span>
                <a href={`mailto:${brand.contact.email}`} className="font-semibold text-canopy-900">
                  {brand.contact.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

import { useState } from 'react'
import { Download, Menu, X } from 'lucide-react'
import { portfolioConfig, uiCopy, type Lang } from '../data/portfolio'

interface NavbarProps {
  lang: Lang
  onToggleLang: (lang: Lang) => void
}

export function Navbar({ lang, onToggleLang }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const navItems = [
    { href: '#projects', label: uiCopy.nav.projects[lang] },
    { href: '#about', label: uiCopy.nav.about[lang] },
    { href: '#experience', label: uiCopy.nav.experience[lang] },
    { href: '#contact', label: uiCopy.nav.contact[lang] },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#090b0e]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          id="nav-brand"
          className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[#eef1f5] transition-colors hover:text-[#2dd4bf]"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-white/12 bg-white/[0.04] font-mono text-xs text-[#2dd4bf]">
            GS
          </span>
          <span>{portfolioConfig.profile.name}</span>
        </a>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-[#98a2b3] transition-colors hover:text-[#eef1f5]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {/* Language toggle */}
          <div
            className="inline-flex items-center rounded-lg border border-white/10 bg-white/[0.03] p-0.5 text-xs font-mono"
            role="group"
            aria-label="Language selector"
          >
            <button
              id="lang-btn-es"
              type="button"
              onClick={() => onToggleLang('es')}
              className={`rounded-md px-2.5 py-1 transition-colors cursor-pointer ${
                lang === 'es'
                  ? 'bg-white/12 text-[#eef1f5]'
                  : 'text-[#98a2b3] hover:text-[#eef1f5]'
              }`}
            >
              ES
            </button>
            <button
              id="lang-btn-en"
              type="button"
              onClick={() => onToggleLang('en')}
              className={`rounded-md px-2.5 py-1 transition-colors cursor-pointer ${
                lang === 'en'
                  ? 'bg-white/12 text-[#eef1f5]'
                  : 'text-[#98a2b3] hover:text-[#eef1f5]'
              }`}
            >
              EN
            </button>
          </div>

          <a
            id="nav-cv-link"
            href={portfolioConfig.profile.cvUrl}
            download
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-[#eef1f5] transition-colors hover:border-white/25 hover:bg-white/[0.08]"
          >
            <Download className="h-3.5 w-3.5 text-[#2dd4bf]" />
            {uiCopy.nav.cv[lang]}
          </a>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            id="mobile-lang-toggle"
            type="button"
            onClick={() => onToggleLang(lang === 'es' ? 'en' : 'es')}
            className="rounded-md border border-white/12 bg-white/[0.04] px-2.5 py-1.5 font-mono text-xs text-[#eef1f5]"
          >
            {lang.toUpperCase()}
          </button>
          <button
            id="mobile-menu-toggle"
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="rounded-md border border-white/12 bg-white/[0.04] p-2 text-[#eef1f5]"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="border-t border-white/[0.07] bg-[#0d1015] px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-sm text-[#cbd5e1] hover:text-[#2dd4bf]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={portfolioConfig.profile.cvUrl}
              download
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex w-fit items-center gap-2 rounded-lg border border-white/12 bg-white/[0.05] px-3.5 py-2 text-xs font-medium text-[#eef1f5]"
            >
              <Download className="h-3.5 w-3.5 text-[#2dd4bf]" />
              {uiCopy.nav.cv[lang]}
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}

import { ArrowDownRight, Download, Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import { portfolioConfig, uiCopy, type Lang } from '../data/portfolio'

interface HeroProps {
  lang: Lang
}

export function Hero({ lang }: HeroProps) {
  const { profile, contact, metrics } = portfolioConfig

  return (
    <section id="top" className="mx-auto max-w-6xl px-5 pb-20 pt-16 sm:px-8 sm:pt-24 lg:pt-28">
      <div className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#2dd4bf]">
          {profile.role[lang]}
        </p>

        <h1 className="mt-5 text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#f5f7fa] sm:text-5xl lg:text-[3.35rem]">
          {profile.heroHeadline[lang]}
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#98a2b3] sm:text-lg">
          {profile.heroSubheadline[lang]}
        </p>

        <p className="mt-4 font-mono text-xs text-[#667085]">
          {profile.location[lang]}
        </p>

        {/* Primary actions */}
        <div className="mt-9 flex flex-wrap items-center gap-3.5">
          <a
            id="hero-cta-projects"
            href="#projects"
            className="inline-flex items-center gap-2 rounded-lg bg-[#2dd4bf] px-5 py-2.5 text-sm font-semibold text-[#061312] transition-colors hover:bg-[#5eead4]"
          >
            {uiCopy.hero.viewProjects[lang]}
            <ArrowDownRight className="h-4 w-4" />
          </a>

          <a
            id="hero-cta-contact"
            href="#contact"
            className="inline-flex items-center gap-2 rounded-lg border border-white/14 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-[#eef1f5] transition-colors hover:border-white/28 hover:bg-white/[0.07]"
          >
            {uiCopy.hero.contactMe[lang]}
          </a>

          <a
            id="hero-cta-cv"
            href={profile.cvUrl}
            download
            className="inline-flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-[#98a2b3] transition-colors hover:text-[#eef1f5]"
          >
            <Download className="h-4 w-4 text-[#2dd4bf]" />
            {uiCopy.hero.downloadCv[lang]}
          </a>
        </div>

        {/* Social & direct links */}
        <div className="mt-8 flex items-center gap-5 text-sm text-[#98a2b3]">
          <a
            href={contact.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 transition-colors hover:text-[#eef1f5]"
          >
            <GithubIcon className="h-4 w-4" />
            <span>GitHub</span>
          </a>
          <a
            href={contact.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 transition-colors hover:text-[#eef1f5]"
          >
            <LinkedinIcon className="h-4 w-4" />
            <span>LinkedIn</span>
          </a>
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex items-center gap-2 transition-colors hover:text-[#eef1f5]"
          >
            <Mail className="h-4 w-4" />
            <span>{contact.email}</span>
          </a>
        </div>
      </div>

      {/* Corporate trajectory trust strip */}
      <div className="mt-14 border-t border-white/[0.08] pt-7">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#667085]">
          {lang === 'es'
            ? 'Experiencia desarrollando software en'
            : 'Software engineering experience across'}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm font-medium text-[#cbd5e1]">
          {portfolioConfig.corporateCompanies.map((company) => (
            <span key={company} className="tracking-tight text-[#cbd5e1]/90">
              {company}
            </span>
          ))}
        </div>
      </div>

      {/* Metrics strip */}
      <div className="mt-10 grid grid-cols-1 gap-6 border-t border-white/[0.08] pt-8 sm:grid-cols-3">
        {metrics.map((metric) => (
          <div key={metric.value + metric.label.es} className="space-y-1.5">
            <div className="font-display text-2xl font-bold tracking-tight text-[#eef1f5] sm:text-3xl">
              {metric.value}
            </div>
            <p className="text-sm text-[#98a2b3]">{metric.label[lang]}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

import { Download } from 'lucide-react'
import { portfolioConfig, uiCopy, type Lang } from '../data/portfolio'

interface AboutAndExperienceProps {
  lang: Lang
}

export function AboutAndExperience({ lang }: AboutAndExperienceProps) {
  const { about, skillGroups, experience, profile } = portfolioConfig

  return (
    <>
      {/* About & Stack */}
      <section id="about" className="section-divider mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#2dd4bf]">
              {uiCopy.about.eyebrow[lang]}
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#f5f7fa] sm:text-3xl">
              {about.title[lang]}
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#98a2b3] sm:text-base">
              {about.paragraphs[lang].map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {/* Dual positioning pillars */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {about.pillars.map((pillar) => (
                <div
                  key={pillar.title.es}
                  className="surface-card rounded-xl p-5"
                >
                  <h3 className="text-sm font-semibold text-[#eef1f5]">
                    {pillar.title[lang]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#98a2b3]">
                    {pillar.description[lang]}
                  </p>
                </div>
              ))}
            </div>

            {/* Education & languages */}
            <div className="surface-card mt-6 rounded-xl p-5 sm:p-6">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#2dd4bf]">
                {uiCopy.about.educationTitle[lang]}
              </h3>
              <div className="mt-4 space-y-4">
                {portfolioConfig.education.map((edu) => (
                  <div
                    key={edu.degree.es}
                    className="flex flex-col justify-between gap-1 border-b border-white/[0.06] pb-3 last:border-b-0 last:pb-0 sm:flex-row sm:items-baseline"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#eef1f5]">{edu.degree[lang]}</p>
                      <p className="text-xs text-[#98a2b3]">{edu.institution}</p>
                    </div>
                    <span className="font-mono text-xs text-[#667085]">{edu.period}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Technical stack column */}
          <div className="lg:col-span-5">
            <div className="surface-card rounded-xl p-6 sm:p-7">
              <h3 className="text-base font-semibold text-[#f5f7fa]">
                {uiCopy.about.stackTitle[lang]}
              </h3>

              <div className="mt-6 space-y-6">
                {skillGroups.map((group) => (
                  <div key={group.title.es}>
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#667085]">
                      {group.title[lang]}
                    </h4>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-xs text-[#cbd5e1]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience & CV */}
      <section
        id="experience"
        className="section-divider mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24"
      >
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#2dd4bf]">
            {uiCopy.experience.eyebrow[lang]}
          </p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#f5f7fa] sm:text-3xl">
            {uiCopy.experience.title[lang]}
          </h2>
        </div>

        <div className="mt-10 space-y-6">
          {experience.map((item) => (
            <article
              key={item.organization + item.role.es}
              className="surface-card rounded-xl p-6 sm:p-7"
            >
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                <div>
                  <h3 className="text-lg font-semibold text-[#f5f7fa]">
                    {item.role[lang]}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-[#2dd4bf]">
                    {item.organization}
                  </p>
                </div>
                <span className="font-mono text-xs text-[#667085]">
                  {item.period[lang]}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#cbd5e1]">
                {item.summary[lang]}
              </p>

              <ul className="mt-4 space-y-2 text-sm text-[#98a2b3]">
                {item.highlights[lang].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#2dd4bf]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* CV download callout */}
        <div className="surface-card mt-8 flex flex-col items-start justify-between gap-5 rounded-xl p-6 sm:flex-row sm:items-center sm:p-7">
          <div className="max-w-xl">
            <h3 className="text-base font-semibold text-[#f5f7fa]">
              {uiCopy.experience.cvCardTitle[lang]}
            </h3>
            <p className="mt-1.5 text-sm text-[#98a2b3]">
              {uiCopy.experience.cvCardText[lang]}
            </p>
          </div>
          <a
            id="experience-cv-download"
            href={profile.cvUrl}
            download
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-white/[0.08] px-4 py-2.5 text-sm font-medium text-[#eef1f5] transition-colors hover:bg-white/[0.14]"
          >
            <Download className="h-4 w-4 text-[#2dd4bf]" />
            {uiCopy.nav.cv[lang]}
          </a>
        </div>
      </section>
    </>
  )
}

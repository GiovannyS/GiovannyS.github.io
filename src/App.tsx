import { useEffect, useState } from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { ProjectsSection } from './components/ProjectsSection'
import { AboutAndExperience } from './components/AboutAndExperience'
import { ContactSection } from './components/ContactSection'
import { uiCopy, type Lang } from './data/portfolio'

function getInitialLang(): Lang {
  if (typeof window === 'undefined') return 'es'
  const saved = window.localStorage.getItem('portfolio_lang')
  if (saved === 'es' || saved === 'en') return saved
  return 'es'
}

export function App() {
  const [lang, setLang] = useState<Lang>(getInitialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    window.localStorage.setItem('portfolio_lang', lang)
  }, [lang])

  return (
    <div className="page-backdrop min-h-screen text-[#eef1f5]">
      <Navbar lang={lang} onToggleLang={setLang} />

      <main>
        <Hero lang={lang} />
        <ProjectsSection lang={lang} />
        <AboutAndExperience lang={lang} />
        <ContactSection lang={lang} />
      </main>

      <footer className="section-divider">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-8 text-xs text-[#667085] sm:flex-row sm:px-8">
          <p>{uiCopy.footer.builtWith[lang]}</p>
          <p className="font-mono">© {new Date().getFullYear()} GiovannyS.github.io</p>
        </div>
      </footer>
    </div>
  )
}

export default App

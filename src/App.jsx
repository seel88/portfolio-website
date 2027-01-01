import { useEffect } from 'react'
import Contact from './components/Contact.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Projects from './components/Projects.jsx'
import SideGuide from './components/SideGuide.jsx'
import Skills from './components/Skills.jsx'
import Timeline from './components/Timeline.jsx'
import ar from './content/ar.js'
import en from './content/en.js'
import { useCurrentSection } from './hooks/useCurrentSection.js'
import { useLanguage } from './hooks/useLanguage.js'
import { useTheme } from './hooks/useTheme.js'

const content = { en, ar }

export default function App() {
  const [language, toggleLanguage] = useLanguage()
  const [theme, toggleTheme] = useTheme()
  const current = useCurrentSection()
  const text = content[language]

  useEffect(() => {
    document.title = text.pageTitle
  }, [text])

  return (
    <>
      <a href="#main" className="button sr-only bg-signal text-night focus:not-sr-only focus:fixed focus:z-20">
        {text.skipLink}
      </a>
      <Header
        text={text.header}
        current={current}
        theme={theme}
        onToggleTheme={toggleTheme}
        onToggleLanguage={toggleLanguage}
      />
      <SideGuide text={text.header} current={current} />
      <main id="main">
        <Hero text={text.hero} />
        <Projects text={text.projects} />
        <Timeline text={text.timeline} />
        <Skills text={text.skills} />
        <Contact text={text.contact} />
      </main>
    </>
  )
}

import { IconLanguage, IconMoon, IconSun } from '@tabler/icons-react'

export default function Header({ text, current, theme, onToggleTheme, onToggleLanguage }) {
  const isDark = theme === 'dark'
  const ThemeIcon = isDark ? IconSun : IconMoon
  const themeLabel = isDark ? text.useLight : text.useDark

  return (
    <header className="sticky top-0 z-10 bg-page">
      <div className="wrap flex items-center gap-2 py-2">
        <a href="#main" className="py-2 font-semibold">
          {text.name}
        </a>
        <nav aria-label={text.menu} className="ms-auto me-4 hidden gap-6 md:flex">
          {text.sections.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className={`py-2 font-normal decoration-2 underline-offset-8 hover:underline ${
                id === current ? 'underline' : ''
              }`}
            >
              {label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          onClick={onToggleLanguage}
          lang={text.otherLanguageCode}
          className="button ms-auto px-3 hover:bg-surface md:ms-0"
        >
          <IconLanguage size={20} aria-hidden="true" />
          {text.otherLanguage}
        </button>
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={themeLabel}
          title={themeLabel}
          className="button px-3 hover:bg-surface"
        >
          <ThemeIcon size={20} aria-hidden="true" />
        </button>
      </div>
      <div aria-hidden="true" className="scroll-progress h-1 bg-accent" />
    </header>
  )
}

import { IconBriefcase, IconMail, IconRocket, IconTools, IconUser } from '@tabler/icons-react'

const icons = {
  about: IconUser,
  projects: IconRocket,
  timeline: IconBriefcase,
  skills: IconTools,
  contact: IconMail,
}

// Icons that stay beside the page while it scrolls. Shown only when the screen has room for them.
export default function SideGuide({ text, current }) {
  return (
    <nav
      aria-label={text.guide}
      className="fixed start-3 top-1/2 z-10 hidden -translate-y-1/2 gap-1 rounded-full bg-surface p-1 min-[1360px]:grid"
    >
      {text.sections.map(({ id, label }) => {
        const Icon = icons[id]
        const isCurrent = id === current

        return (
          <a
            key={id}
            href={`#${id}`}
            aria-label={label}
            aria-current={isCurrent ? 'true' : undefined}
            title={label}
            className={`grid size-11 place-items-center rounded-full transition-colors ${
              isCurrent ? 'bg-signal text-night' : 'text-ink hover:bg-page'
            }`}
          >
            <Icon size={22} stroke={1.5} aria-hidden="true" />
          </a>
        )
      })}
    </nav>
  )
}

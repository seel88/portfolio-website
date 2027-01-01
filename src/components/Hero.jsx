import { IconDownload, IconMail } from '@tabler/icons-react'
import { email, resume } from '../content/links.js'
import ToolIcons from './ToolIcons.jsx'

export default function Hero({ text }) {
  return (
    <section id="about" className="wrap py-12 md:py-20">
      <h1 className="max-w-[22ch] text-4xl leading-tight md:text-6xl md:leading-tight">{text.title}</h1>
      <div className="mt-8 grid gap-10 md:grid-cols-[1.2fr_1fr] md:gap-16">
        <div>
          <p className="max-w-[58ch] text-lg text-muted">{text.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={resume} download className="button bg-signal text-night hover:bg-[#ffd55f]">
              <IconDownload size={20} aria-hidden="true" />
              {text.resume} <span className="font-light">{text.resumeNote}</span>
            </a>
            <a href={`mailto:${email}`} className="button border border-line hover:bg-surface">
              <IconMail size={20} aria-hidden="true" />
              {text.email}
            </a>
          </div>
        </div>
        <ToolIcons text={text} />
      </div>
    </section>
  )
}

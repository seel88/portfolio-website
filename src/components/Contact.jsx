import { useState } from 'react'
import { IconBrandGithub, IconBrandLinkedin, IconCheck, IconCopy, IconMapPin } from '@tabler/icons-react'
import { email, github, linkedin } from '../content/links.js'

export default function Contact({ text }) {
  const [copied, setCopied] = useState(false)
  const CopyIcon = copied ? IconCheck : IconCopy

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
    } catch {
      // The address is on the page as text, so it can still be selected by hand.
    }
  }

  return (
    <section id="contact" className="grid min-h-[60svh] items-center bg-petrol text-white">
      <div className="wrap w-full py-14">
        <h2 className="max-w-[24ch] text-3xl md:text-4xl">{text.title}</h2>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
          <a
            href={`mailto:${email}`}
            className="text-xl font-medium wrap-anywhere underline decoration-2 underline-offset-8 md:text-3xl"
          >
            <bdi>{email}</bdi>
          </a>
          <button type="button" onClick={copyEmail} className="button bg-signal text-night hover:bg-[#ffd55f]">
            <CopyIcon size={20} aria-hidden="true" />
            <span aria-live="polite">{copied ? text.copied : text.copy}</span>
          </button>
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-2">
          <a href={linkedin} className="flex items-center gap-2 py-2 font-medium hover:underline">
            <IconBrandLinkedin size={24} aria-hidden="true" /> LinkedIn
          </a>
          <a href={github} className="flex items-center gap-2 py-2 font-medium hover:underline">
            <IconBrandGithub size={24} aria-hidden="true" /> GitHub
          </a>
          <span className="flex items-center gap-2 py-2">
            <IconMapPin size={24} aria-hidden="true" /> {text.place}
          </span>
        </div>
      </div>
    </section>
  )
}

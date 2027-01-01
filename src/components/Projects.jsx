import { IconBrandGithub, IconPlus } from '@tabler/icons-react'
import { compassCode, portfolioCode, registryCode } from '../content/links.js'

// A smaller project: title on one side, text on the other, and a link if its code is public.
function SmallProject({ project, code }) {
  return (
    <div className="scroll-rise grid gap-4 border-t border-line py-14 md:grid-cols-[1fr_1.4fr] md:gap-16">
      <div>
        <h3 className="text-2xl">{project.title}</h3>
        {project.note && <p className="mt-1 text-sm text-muted">{project.note}</p>}
      </div>
      <div>
        <p className="max-w-[62ch] text-lg">{project.summary}</p>
        <p className="mt-3 text-muted">{project.stack}</p>
        {code && (
          <a href={code} className="button mt-5 border border-line hover:bg-surface">
            <IconBrandGithub size={20} aria-hidden="true" />
            {project.code}
          </a>
        )}
      </div>
    </div>
  )
}

export default function Projects({ text }) {
  const { mebco, compass, registry, portfolio } = text

  return (
    <section id="projects" className="pt-10">
      <div className="wrap">
        <h2 className="text-3xl md:text-4xl">{text.title}</h2>

        <div className="scroll-rise mt-8 grid gap-10 md:grid-cols-[1.4fr_1fr] md:gap-16">
          <div>
            <h3 className="text-2xl">{mebco.title}</h3>
            <p className="mt-4 max-w-[62ch] text-lg">{mebco.summary}</p>
            <p className="mt-4 max-w-[62ch] text-muted">{mebco.stack}</p>
          </div>
          <dl className="grid content-start gap-4">
            {mebco.facts.map((fact) => (
              <div key={fact.value} className="grid grid-cols-[4.5rem_1fr] items-center gap-3">
                <dt className="order-2">{fact.label}</dt>
                <dd className="text-5xl font-semibold leading-none">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <details className="group my-8">
          <summary className="button list-none border border-line hover:bg-surface">
            <IconPlus size={20} aria-hidden="true" className="transition-transform group-open:rotate-45" />
            {mebco.detailsLabel}
          </summary>
          <div className="mt-6 grid gap-x-16 gap-y-6 md:grid-cols-2">
            {mebco.details.map((detail) => (
              <div key={detail.title}>
                <h4 className="font-semibold">{detail.title}</h4>
                <p className="mt-1 max-w-[62ch]">{detail.body}</p>
              </div>
            ))}
          </div>
        </details>

        <div className="mt-14">
          <SmallProject project={compass} code={compassCode} />
          <SmallProject project={registry} code={registryCode} />
          <SmallProject project={portfolio} code={portfolioCode} />
        </div>
      </div>
    </section>
  )
}

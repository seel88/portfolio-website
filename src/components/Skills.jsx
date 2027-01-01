import {
  IconCertificate,
  IconClipboardList,
  IconCode,
  IconDatabase,
  IconMessageLanguage,
  IconNetwork,
  IconShieldCheck,
  IconTools,
} from '@tabler/icons-react'

const icons = {
  languages: IconCode,
  tools: IconTools,
  databases: IconDatabase,
  security: IconShieldCheck,
  network: IconNetwork,
  practices: IconClipboardList,
}

export default function Skills({ text }) {
  return (
    <section id="skills" className="wrap py-14">
      <h2 className="text-3xl md:text-4xl">{text.title}</h2>
      <div className="mt-8 grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {text.groups.map((group) => (
          <SkillGroup key={group.icon} Icon={icons[group.icon]} title={group.title}>
            <p>{group.items}</p>
          </SkillGroup>
        ))}
      </div>

      <div className="mt-12 grid gap-x-12 gap-y-8 border-t border-line pt-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <SkillGroup Icon={IconCertificate} title={text.certificatesTitle}>
            <ul className="grid gap-x-12 gap-y-3 sm:grid-cols-2">
              {text.certificates.map((certificate) => (
                <li key={certificate.name}>
                  {certificate.name}
                  <span className="block text-muted">{certificate.issuer}</span>
                </li>
              ))}
            </ul>
          </SkillGroup>
        </div>
        <SkillGroup Icon={IconMessageLanguage} title={text.spokenTitle}>
          <p>{text.spoken}</p>
        </SkillGroup>
      </div>
    </section>
  )
}

function SkillGroup({ Icon, title, children }) {
  return (
    <div className="scroll-rise grid grid-cols-[1.75rem_1fr] content-start gap-x-4 gap-y-1">
      <Icon size={28} stroke={1.5} aria-hidden="true" />
      <h3 className="text-lg">{title}</h3>
      <div className="col-start-2">{children}</div>
    </div>
  )
}

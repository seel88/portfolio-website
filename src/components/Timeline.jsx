import { IconBriefcase, IconCode, IconSchool, IconUsers } from '@tabler/icons-react'

const icons = { school: IconSchool, code: IconCode, work: IconBriefcase, team: IconUsers }

// Turns 'YYYY-MM' into a count of months, so that dates can be subtracted.
function toMonths(date) {
  const [year, month] = date.split('-').map(Number)
  return year * 12 + month - 1
}

function thisMonth() {
  const now = new Date()
  return now.getFullYear() * 12 + now.getMonth()
}

export default function Timeline({ text }) {
  const first = Math.min(...text.items.map((item) => toMonths(item.start)))
  // The chart ends when the current month does.
  const last = thisMonth() + 1
  const percent = (months) => `${(months / (last - first)) * 100}%`

  // Every January gets a year label, except one too close to the end, where the label would not fit.
  const labelSpace = 6
  const januaries = []
  for (let month = Math.ceil(first / 12) * 12; month <= last - labelSpace; month += 12) {
    januaries.push(month)
  }

  return (
    <section id="timeline" className="wrap py-10">
      <h2 className="text-3xl md:text-4xl">{text.title}</h2>

      {/* The years stay under the header while the bars scroll past. */}
      <div aria-hidden="true" className="pointer-events-none sticky top-16 z-10 mt-6 grid gap-x-12 text-sm text-muted md:grid-cols-2">
        <div className="relative h-9 border-b border-line bg-page md:col-start-2">
          {januaries.map((month) => (
            <span key={month} className="absolute top-2" style={{ insetInlineStart: percent(month - first) }}>
              {month / 12}
            </span>
          ))}
        </div>
      </div>

      <ol className="mt-6 grid gap-8">
        {text.items.map((item) => {
          const Icon = icons[item.icon]
          const start = toMonths(item.start)
          const end = item.end ? toMonths(item.end) + 1 : last

          return (
            <li key={item.start} className="scroll-rise grid items-center gap-x-12 gap-y-3 md:grid-cols-2">
              <div className="flex gap-4">
                <Icon size={28} stroke={1.5} aria-hidden="true" className="mt-0.5 shrink-0" />
                <div>
                  <h3 className="text-lg">{item.title}</h3>
                  <p>
                    {item.place}
                    <span className="block text-muted">{item.dates}</span>
                  </p>
                  {item.note && <p className="mt-1 max-w-[56ch] text-muted">{item.note}</p>}
                </div>
              </div>
              <div aria-hidden="true" className="relative h-5 rounded bg-surface">
                <div
                  className="scroll-draw absolute inset-y-0 min-w-2 rounded bg-accent"
                  style={{ insetInlineStart: percent(start - first), width: percent(end - start) }}
                />
                {/* A thin line where each labelled year starts. */}
                {januaries.map((month) => (
                  <div
                    key={month}
                    className="absolute inset-y-0 w-0.5 bg-page"
                    style={{ insetInlineStart: percent(month - first) }}
                  />
                ))}
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

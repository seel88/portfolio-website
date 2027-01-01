import { useState } from 'react'
import {
  IconApi,
  IconBrandCSharp,
  IconBrandJavascript,
  IconBrandReact,
  IconBrandTailwind,
  IconBrandVite,
  IconDatabase,
} from '@tabler/icons-react'

const tools = [
  { id: 'react', Icon: IconBrandReact },
  { id: 'vite', Icon: IconBrandVite },
  { id: 'tailwind', Icon: IconBrandTailwind },
  { id: 'javascript', Icon: IconBrandJavascript },
  { id: 'csharp', Icon: IconBrandCSharp },
  { id: 'api', Icon: IconApi },
  { id: 'sql', Icon: IconDatabase },
]

// A row of icons. Picking one shows where that tool was used.
export default function ToolIcons({ text }) {
  const [selected, setSelected] = useState(null)
  const tool = text.tools[selected]

  return (
    <div className="md:pt-2">
      <div className="grid max-w-md grid-cols-7 gap-1 sm:gap-2">
        {tools.map(({ id, Icon }) => {
          const isSelected = selected === id
          const name = text.tools[id].name

          return (
            <button
              key={id}
              type="button"
              onClick={() => setSelected(id)}
              aria-pressed={isSelected}
              aria-label={name}
              title={name}
              className={`grid aspect-square place-items-center rounded-lg transition-colors hover:bg-signal hover:text-night ${
                isSelected ? 'bg-signal text-night' : 'bg-surface'
              }`}
            >
              <Icon className="size-3/5" stroke={1.5} aria-hidden="true" />
            </button>
          )
        })}
      </div>
      <p aria-live="polite" className="mt-3 min-h-[3.3em] max-w-md">
        {tool ? (
          <>
            <strong className="font-semibold">{tool.name}</strong>
            <br />
            {tool.use}
          </>
        ) : (
          <span className="text-muted">{text.toolsHint}</span>
        )}
      </p>
    </div>
  )
}

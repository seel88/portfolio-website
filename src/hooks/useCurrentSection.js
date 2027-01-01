import { useEffect, useState } from 'react'

// Returns the id of the section that crosses the middle of the screen.
export function useCurrentSection() {
  const [current, setCurrent] = useState('about')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting)
        if (visible) setCurrent(visible.target.id)
      },
      // Shrinks the watched area to a thin line across the middle.
      { rootMargin: '-50% 0px -50% 0px' },
    )

    document.querySelectorAll('main section').forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return current
}

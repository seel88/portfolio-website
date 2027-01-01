// Set the theme before the first paint, so the page never flashes the wrong colours.
try {
  const saved = localStorage.getItem('theme')
  const system = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  document.documentElement.dataset.theme = saved || system
} catch {
  document.documentElement.dataset.theme = 'light'
}

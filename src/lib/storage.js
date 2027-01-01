// Some browsers block localStorage. The site still works then, it just forgets the choice.
export function load(key) {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

export function save(key, value) {
  try {
    localStorage.setItem(key, value)
  } catch {
    // Nothing to do.
  }
}

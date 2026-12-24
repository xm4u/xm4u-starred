;(() => {
  try {
    let stored = null
    try {
      stored = localStorage.getItem('theme')
    } catch {
      /* storage blocked: follow the system theme */
    }
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const dark = stored === 'dark' || ((!stored || stored === 'system') && systemDark)
    document.documentElement.classList.toggle('dark', dark)
  } catch {
    /* no-op */
  }
})()

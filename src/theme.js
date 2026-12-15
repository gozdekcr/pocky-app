// Light / dark mode. The choice is saved in localStorage; on the first visit we follow
// the device setting. index.html sets the theme before the page is drawn (no flash),
// and this file changes it when the user presses the moon / sun button.
const THEME_KEY = 'pocky-theme'

// The color of the browser bar on phones, same as the page background in each theme.
const BAR_COLORS = { light: '#FBF3EC', dark: '#0F1E2E' }

// The theme on the page right now: 'light' or 'dark'.
export function getTheme() {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

// Makes the browser bar match the theme on the page.
export function updateBarColor() {
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', BAR_COLORS[getTheme()])
}

export function setTheme(theme) {
  document.documentElement.dataset.theme = theme
  updateBarColor()
  try {
    localStorage.setItem(THEME_KEY, theme)
  } catch {
    // Storage blocked: the theme still changes, it just isn't remembered next time.
  }
}

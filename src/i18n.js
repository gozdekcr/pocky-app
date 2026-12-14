import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import tr from './locales/tr.json'
import en from './locales/en.json'

// The chosen language is saved in localStorage under this key.
const STORAGE_KEY = 'pocky-language'
const SUPPORTED = ['tr', 'en']

function getSavedLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return SUPPORTED.includes(saved) ? saved : 'tr'
  } catch {
    // localStorage can be blocked (e.g. private mode). Fall back to Turkish.
    return 'tr'
  }
}

i18n.use(initReactI18next).init({
  resources: {
    tr: { translation: tr },
    en: { translation: en },
  },
  lng: getSavedLanguage(),
  fallbackLng: 'tr',
  interpolation: { escapeValue: false }, // React already escapes values
})

// Runs on every language change: save the choice and update <html lang>.
function onLanguageChanged(lng) {
  document.documentElement.lang = lng
  try {
    localStorage.setItem(STORAGE_KEY, lng)
  } catch {
    // Saving failed; the app still works, the choice just isn't remembered.
  }
}

i18n.on('languageChanged', onLanguageChanged)
document.documentElement.lang = i18n.language

export default i18n

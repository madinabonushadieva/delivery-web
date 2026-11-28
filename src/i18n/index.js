import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

import uz from './uz.json'
import ru from './ru.json'
import en from './en.json'

const STORAGE_KEY = 'lang'
const LANGS = ['uz', 'ru', 'en']

const saved = localStorage.getItem(STORAGE_KEY)
const initial = LANGS.includes(saved) ? saved : 'uz'

i18n.use(initReactI18next).init({
    resources: {
        uz: { translation: uz },
        ru: { translation: ru },
        en: { translation: en },
    },
    lng: initial,
    fallbackLng: 'uz',
    interpolation: { escapeValue: false },
})

document.documentElement.lang = i18n.language

/** Tilni almashtirish: i18n + localStorage + <html lang> */
export function setLanguage(lng) {
    if (!LANGS.includes(lng)) return
    i18n.changeLanguage(lng)
    localStorage.setItem(STORAGE_KEY, lng)
    document.documentElement.lang = lng
}

export default i18n

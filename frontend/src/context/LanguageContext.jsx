import { createContext, useContext, useEffect, useState } from 'react'
import { translations } from '../data/translations'

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
    const [lang, setLang] = useState(() => localStorage.getItem('lang') || 'hi')

    useEffect(() => {
        document.documentElement.lang = lang
        localStorage.setItem('lang', lang)
    }, [lang])

    const toggleLang = () => setLang((l) => (l === 'hi' ? 'en' : 'hi'))
    const t = translations[lang] || translations.hi
    return <LanguageContext.Provider value={{ lang, toggleLang, t }}>{children}</LanguageContext.Provider>
}

export const useLanguage = () => useContext(LanguageContext)
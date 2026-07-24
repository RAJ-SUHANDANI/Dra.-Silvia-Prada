import { createContext, useContext, useState, useCallback } from 'react'
import { translations } from '../data/siteData'

const LanguageContext = createContext()

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en')

  const toggleLang = useCallback(() => {
    setLang(prev => prev === 'en' ? 'es' : 'en')
  }, [])

  const t = useCallback((key) => {
    const keys = key.split('.')
    let val = translations
    for (const k of keys) {
      if (val && typeof val === 'object' && k in val) {
        val = val[k]
      } else {
        return key
      }
    }
    if (val && typeof val === 'object' && 'en' in val) {
      return val[lang] || val.en
    }
    return val || key
  }, [lang])

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}

export default LanguageContext
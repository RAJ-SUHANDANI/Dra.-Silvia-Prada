import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const navLinks = [
  { label: { en: 'Services', es: 'Servicios' }, href: '#services' },
  { label: { en: 'Before & After', es: 'Antes y Después' }, href: '#before-after' },
  { label: { en: 'About', es: 'Sobre Mí' }, href: '#about' },
  { label: { en: 'Gallery', es: 'Galería' }, href: '#gallery' },
  { label: { en: 'Contact', es: 'Contacto' }, href: '#contact' },
]

export default function Navbar({ className = '' }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { lang, setLang } = useLanguage()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (e, href) => {
    e.preventDefault()
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-warm-white/90 backdrop-blur-xl shadow-[0_1px_0_rgba(0,0,0,0.04)]'
          : 'bg-transparent'
      } ${className}`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 lg:h-24">
          <a href="#" className="flex items-center gap-2 group">
            <span className={`text-2xl lg:text-3xl font-serif tracking-wide transition-colors ${
              scrolled ? 'text-charcoal' : 'text-warm-white'
            }`}>
              Silvia Prada
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNav(e, link.href)}
                className={`group relative text-sm uppercase tracking-[0.15em] font-medium transition-colors duration-300 ${
                  scrolled ? 'text-charcoal/70 hover:text-charcoal' : 'text-warm-white/80 hover:text-warm-white'
                }`}
              >
                {link.label[lang]}
                <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-gold transition-all duration-300 group-hover:w-full hover:w-full" />
              </a>
            ))}

            <div className="flex items-center gap-1 ml-4 pl-4 border-l border-gold/30">
              <button
                onClick={() => setLang('en')}
                className={`px-2 py-1 text-xs font-medium uppercase tracking-wider transition-colors ${
                  lang === 'en' ? 'text-gold' : scrolled ? 'text-charcoal/50' : 'text-warm-white/60'
                }`}
              >
                EN
              </button>
              <span className={`text-xs ${scrolled ? 'text-charcoal/30' : 'text-warm-white/40'}`}>|</span>
              <button
                onClick={() => setLang('es')}
                className={`px-2 py-1 text-xs font-medium uppercase tracking-wider transition-colors ${
                  lang === 'es' ? 'text-gold' : scrolled ? 'text-charcoal/50' : 'text-warm-white/60'
                }`}
              >
                ES
              </button>
            </div>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`lg:hidden p-2 transition-colors ${
              scrolled ? 'text-charcoal' : 'text-warm-white'
            }`}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden fixed inset-0 top-20 bg-warm-white/98 backdrop-blur-xl z-40 overflow-y-auto"
          >
            <div className="px-6 py-8 flex flex-col gap-6 min-h-screen">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNav(e, link.href)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="text-charcoal/80 hover:text-charcoal text-lg font-serif tracking-wide py-3 border-b border-champagne/20"
                >
                  {link.label[lang]}
                </motion.a>
              ))}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="flex items-center gap-3 pt-4 mt-4"
              >
                <button
                  onClick={() => setLang('en')}
                  className={`px-5 py-2 text-sm font-medium uppercase tracking-wider rounded-full transition-colors ${
                    lang === 'en' ? 'bg-charcoal text-warm-white' : 'bg-champagne/30 text-charcoal/60'
                  }`}
                >
                  EN
                </button>
                <button
                  onClick={() => setLang('es')}
                  className={`px-5 py-2 text-sm font-medium uppercase tracking-wider rounded-full transition-colors ${
                    lang === 'es' ? 'bg-charcoal text-warm-white' : 'bg-champagne/30 text-charcoal/60'
                  }`}
                >
                  ES
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
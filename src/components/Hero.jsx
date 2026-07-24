import { motion } from 'framer-motion'
import { Calendar, ArrowRight } from 'lucide-react'
import { FaInstagram } from 'react-icons/fa'
import { useLanguage } from '../context/LanguageContext'
import { siteConfig } from '../data/siteData'

export default function Hero({ className = '' }) {
  const { lang, t } = useLanguage()

  const handleScroll = (id) => {
    const el = document.querySelector(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const headlineParts = siteConfig.headline[lang].split(',')

  return (
    <section id="hero" className={`relative min-h-screen flex items-center overflow-hidden ${className}`}>
      <div className="absolute inset-0">
        <img
          src="/images/dra-silvia-hero.jpg"
          alt="Dra. Silvia Prada"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/70 via-charcoal/50 to-charcoal/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 py-32 lg:py-48">
        <div className="max-w-3xl">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-block text-gold-light text-sm uppercase tracking-[0.25em] font-medium mb-6"
          >
            {t('sections.heroTag')}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-serif text-warm-white leading-[1.1] tracking-tight text-balance"
          >
            {headlineParts[0]},
            <br />
            <span className="gold-text">{headlineParts[1]?.trim()}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-warm-white/70 text-lg sm:text-xl mt-6 max-w-xl leading-relaxed"
          >
            {siteConfig.subheadline[lang]}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-wrap gap-4 mt-10"
          >
            <button
              onClick={() => handleScroll('#contact')}
              className="group relative overflow-hidden rounded-full px-8 py-4 gold-gradient text-charcoal font-medium text-sm uppercase tracking-[0.15em] transition-all duration-500 hover:shadow-[0_8px_30px_rgba(201,169,110,0.35)]"
            >
              <span className="relative z-10 flex items-center gap-2">
                <Calendar size={16} />
                {t('nav.book')}
              </span>
            </button>

            <button
              onClick={() => handleScroll('#before-after')}
              className="group rounded-full px-8 py-4 border border-warm-white/30 text-warm-white font-medium text-sm uppercase tracking-[0.15em] transition-all duration-500 hover:bg-warm-white/10 hover:border-warm-white/50 flex items-center gap-2"
            >
              {t('nav.viewSmiles')}
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </button>

            <a
              href="https://www.instagram.com/odsilviaprada"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-full px-8 py-4 border border-gold/40 text-gold-light font-medium text-sm uppercase tracking-[0.15em] transition-all duration-500 hover:bg-gold/10 hover:border-gold flex items-center gap-2"
            >
              <FaInstagram size={16} />
              {t('nav.instagram')}
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="flex flex-wrap gap-6 mt-16 lg:mt-24"
        >
          {siteConfig.stats.slice(0, 3).map((stat, i) => (
            <div
              key={i}
              className={`glass rounded-2xl px-8 py-6 min-w-[180px] ${
                i === 1 ? 'animate-float-delayed' : i === 2 ? 'animate-float' : ''
              }`}
            >
              <div className="gold-text text-3xl lg:text-4xl font-serif font-bold">{stat.value}{stat.suffix}</div>
              <div className="text-warm-white/60 text-sm mt-1 uppercase tracking-[0.1em]">{stat.label[lang]}</div>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="flex items-center gap-2 text-warm-white/40 text-xs uppercase tracking-[0.2em]">
          <span>EN</span>
          <span className="w-8 h-[1px] bg-gold/50" />
          <span>ES</span>
        </div>
      </motion.div>
    </section>
  )
}
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Sparkles, Gem, Droplets, Sun, Eye, Move, Anchor, Crosshair,
  Shield, Heart, Droplet, Activity, Zap,
} from 'lucide-react'
import { services } from '../data/siteData'
import { useLanguage } from '../context/LanguageContext'

const iconMap = {
  Sparkles, Gem, Droplets, Sun, Eye, Move, Anchor,
  Crosshair, Shield, Heart, Droplet, Activity, Zap,
}

const categories = [
  { id: 'all', label: { en: 'All Treatments', es: 'Todos' } },
  { id: 'dental', label: { en: 'Dental', es: 'Dental' } },
  { id: 'aesthetics', label: { en: 'Aesthetics', es: 'Estética' } },
]

const aestheticsIds = ['lip-fillers', 'lip-hydration', 'botox', 'botox-bruxism', 'facial-harmonization']

export default function Services({ className = '' }) {
  const { lang } = useLanguage()
  const [activeCategory, setActiveCategory] = useState('all')

  const filtered = services.filter((s) => {
    if (activeCategory === 'all') return true
    const isAesthetics = aestheticsIds.includes(s.id)
    return activeCategory === 'aesthetics' ? isAesthetics : !isAesthetics
  })

  return (
    <section id="services" className={`py-24 lg:py-36 bg-off-white ${className}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 lg:mb-16"
        >
          <span className="text-gold text-sm uppercase tracking-[0.25em] font-medium">Our Services</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-charcoal mt-4">
            Premium Care, <span className="gold-text">Exceptional Results</span>
          </h2>
        </motion.div>

        <div className="flex justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium uppercase tracking-[0.1em] transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'gold-gradient text-charcoal shadow-lg shadow-gold/20'
                  : 'bg-transparent text-charcoal/50 border border-charcoal/10 hover:border-gold/30 hover:text-charcoal/80'
              }`}
            >
              {cat.label[lang]}
            </button>
          ))}
        </div>

        <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((service, i) => {
              const Icon = iconMap[service.icon]
              return (
                <motion.div
                  key={service.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: '-50px' }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="break-inside-avoid"
                >
                  <div className="group bg-white rounded-3xl p-8 luxury-shadow luxury-shadow-hover cursor-pointer h-full">
                    <div className="flex items-start justify-between mb-6">
                      <div className="w-12 h-12 rounded-2xl gold-gradient/20 bg-gold/10 flex items-center justify-center">
                        {Icon && <Icon size={22} className="text-gold" />}
                      </div>
                      <span className="text-xs text-gold font-medium uppercase tracking-[0.1em] bg-gold/5 px-3 py-1 rounded-full">
                        {service.duration[lang]}
                      </span>
                    </div>
                    <h3 className="text-xl font-serif text-charcoal mb-3">{service.title[lang]}</h3>
                    <p className="text-charcoal/60 text-sm leading-relaxed">{service.description[lang]}</p>
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
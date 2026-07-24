import { motion } from 'framer-motion'
import { Feather, Leaf, Globe, Microchip, Star, Heart, Monitor, User } from 'lucide-react'
import { whyChoose } from '../data/siteData'
import { useLanguage } from '../context/LanguageContext'

const iconMap = { Feather, Leaf, Globe, Microchip, Star, Heart, Monitor, User }

export default function WhyChoose({ className = '' }) {
  const { lang, t } = useLanguage()

  return (
    <section className={`py-24 lg:py-36 bg-soft-beige/40 ${className}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm uppercase tracking-[0.25em] font-medium">{t('sections.whyChoose')}</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-charcoal mt-4">
            {t('sections.whyChooseTitle1')} <span className="gold-text">{t('sections.whyChooseTitle2')}</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyChoose.map((item, i) => {
            const Icon = iconMap[item.icon]
            return (
              <motion.div
                key={item.title.en}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group bg-white rounded-3xl p-8 luxury-shadow luxury-shadow-hover cursor-pointer"
              >
                <div className="w-14 h-14 rounded-2xl bg-gold/10 flex items-center justify-center mb-5 group-hover:bg-gold/20 transition-colors duration-300">
                  {Icon && <Icon size={26} className="text-gold" />}
                </div>
                <h3 className="text-lg font-serif text-charcoal mb-3">{item.title[lang]}</h3>
                <p className="text-charcoal/60 text-sm leading-relaxed">{item.description[lang]}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
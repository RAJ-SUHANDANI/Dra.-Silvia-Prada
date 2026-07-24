import { motion } from 'framer-motion'
import { Feather, Leaf, Heart, Star } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const philosophyCards = [
  { icon: Feather, title: 'Minimally Invasive', description: 'Preserving natural tooth structure is our priority.' },
  { icon: Leaf, title: 'Naturally Beautiful', description: 'Results that look like they belong to you.' },
  { icon: Heart, title: 'Patient-Centered', description: 'Your comfort and confidence come first.' },
  { icon: Star, title: 'Artistic Precision', description: 'Every detail crafted with an artistic eye.' },
]

export default function About({ className = '' }) {
  const { lang, t } = useLanguage()

  return (
    <section id="about" className={`py-24 lg:py-36 bg-warm-white ${className}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-3xl">
              <img
                src="/images/dra-silvia-about.jpg"
                alt="Dra. Silvia Prada"
                className="w-full h-[500px] lg:h-[650px] object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/20 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 lg:w-40 lg:h-40 gold-gradient rounded-3xl -z-10" />
            <div className="absolute -top-6 -left-6 w-24 h-24 lg:w-32 lg:h-32 border-2 border-champagne rounded-3xl -z-10" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-gold text-sm uppercase tracking-[0.25em] font-medium">{t('sections.about')}</span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-charcoal mt-4 leading-[1.15]">
              {t('sections.aboutTitle1')}
              <br />
              <span className="gold-text">{t('sections.aboutTitle2')}</span>
            </h2>

            <div className="mt-8 space-y-5 text-charcoal/70 leading-relaxed text-sm sm:text-base">
              <p>
                With over 15 years of experience in cosmetic dentistry and facial aesthetics, Dra. Silvia Prada has
                established herself as a leading voice in minimally invasive aesthetic treatments.
              </p>
              <p>
                Trained internationally and practicing in the heart of Mexico City, she combines technical excellence
                with an artist's sensibility — ensuring every smile she creates is as unique as the person wearing it.
              </p>
            </div>

            <blockquote className="mt-10 border-l-2 border-gold pl-6">
              <p className="text-xl sm:text-2xl lg:text-3xl font-serif text-charcoal/90 italic leading-snug">
                "A beautiful smile isn't about perfection. It's about harmony — with your face, your personality, and
                your confidence."
              </p>
            </blockquote>

            <div className="mt-8 signature-font text-lg text-charcoal/60">
              — Dra. Silvia Prada
            </div>

            <div className="grid grid-cols-2 gap-4 mt-12">
              {philosophyCards.map((item, i) => {
                const Icon = item.icon
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                    className="glass-dark rounded-2xl p-5 luxury-shadow"
                  >
                    <Icon size={20} className="text-gold mb-3" />
                    <h4 className="font-serif text-charcoal text-base mb-1">{item.title}</h4>
                    <p className="text-charcoal/50 text-xs leading-relaxed">{item.description}</p>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
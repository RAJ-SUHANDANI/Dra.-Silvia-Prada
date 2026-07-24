import { useRef } from 'react'
import { motion, useInView, animate } from 'framer-motion'
import { useEffect } from 'react'
import { siteConfig } from '../data/siteData'
import { useLanguage } from '../context/LanguageContext'

function Counter({ value, suffix = '+', label }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return
    const node = ref.current
    if (!node) return
    const controls = animate(0, value, {
      duration: 2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (val) => {
        node.textContent = Math.round(val)
      },
    })
    return () => controls.stop()
  }, [isInView, value])

  return (
    <div className="text-center">
      <div className="gold-text text-4xl sm:text-5xl lg:text-6xl font-serif font-bold mb-2">
        <span ref={ref}>0</span>
        <span>{suffix}</span>
      </div>
      <div className="text-warm-white/60 text-sm uppercase tracking-[0.15em] font-medium">{label}</div>
    </div>
  )
}

export default function TrustBar({ className = '' }) {
  const { lang, t } = useLanguage()

  return (
    <section className={`relative py-20 lg:py-28 overflow-hidden ${className}`}>
      <div className="absolute inset-0 bg-charcoal" />
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C9A96E' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 lg:mb-16"
        >
          <span className="text-gold text-sm uppercase tracking-[0.25em] font-medium">{t('sections.trust')}</span>
          <h2 className="text-warm-white text-3xl sm:text-4xl lg:text-5xl font-serif mt-4">
            Trust in Every Smile
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {siteConfig.stats.map((stat, i) => (
            <motion.div
              key={stat.label.en}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <Counter value={stat.value} suffix={stat.suffix} label={stat.label[lang]} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
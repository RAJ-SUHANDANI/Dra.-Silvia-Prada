import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { useLanguage } from '../context/LanguageContext'
import { siteConfig } from '../data/siteData'

const serviceOptions = [
  'Smile Design',
  'Veneers',
  'Whitening',
  'Aligners',
  'Lip Fillers',
  'Botox',
  'Other',
]

function FloatingLabelInput({ label, id, type = 'text', component: Comp = 'input', options, placeholder, ...props }) {
  const [focused, setFocused] = useState(false)
  const [hasValue, setHasValue] = useState(false)
  const showPlaceholder = focused || hasValue

  return (
    <div className="relative group">
      {Comp === 'select' ? (
        <select
          id={id}
          onFocus={() => setFocused(true)}
          onBlur={(e) => { setFocused(false); setHasValue(!!e.target.value) }}
          onChange={(e) => setHasValue(!!e.target.value)}
          className="peer w-full bg-transparent border-b border-charcoal/20 pt-6 pb-2 text-charcoal font-sans text-base outline-none transition-colors focus:border-gold appearance-none cursor-pointer"
          {...props}
        >
          <option value="" disabled />
          {options.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      ) : Comp === 'textarea' ? (
        <textarea
          id={id}
          rows={4}
          placeholder={showPlaceholder ? placeholder : ''}
          onFocus={() => setFocused(true)}
          onBlur={(e) => { setFocused(false); setHasValue(!!e.target.value) }}
          onChange={(e) => setHasValue(!!e.target.value)}
          className="peer w-full bg-transparent border-b border-charcoal/20 pt-6 pb-2 text-charcoal font-sans text-base outline-none transition-colors focus:border-gold resize-none"
          {...props}
        />
      ) : (
        <input
          id={id}
          type={type}
          onFocus={() => setFocused(true)}
          onBlur={(e) => { setFocused(false); setHasValue(!!e.target.value) }}
          onChange={(e) => setHasValue(!!e.target.value)}
          className="peer w-full bg-transparent border-b border-charcoal/20 pt-6 pb-2 text-charcoal font-sans text-base outline-none transition-colors focus:border-gold"
          {...props}
        />
      )}
      <label
        htmlFor={id}
        className={`absolute left-0 top-6 font-sans text-sm transition-all duration-300 pointer-events-none ${
          focused || hasValue
            ? '-translate-y-5 text-xs text-gold'
            : 'text-charcoal/40'
        }`}
      >
        {label}
      </label>
    </div>
  )
}

function ContactCard({ item, index }) {
  const Icon = item.icon
  const lines = item.value.split('\n')

  const content = (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className={`group flex items-start gap-4 rounded-2xl p-5 transition-all duration-300 ${item.tint} ${item.hoverTint} luxury-shadow cursor-pointer`}
    >
      <div className="shrink-0 w-11 h-11 rounded-xl flex items-center justify-center bg-white/60 backdrop-blur-sm">
        <Icon size={20} />
      </div>
      <div className="min-w-0">
        <p className="text-xs uppercase tracking-[0.12em] font-medium text-charcoal/50 mb-0.5">{item.title}</p>
        {lines.length > 1 ? (
          lines.map((line, i) => (
            <p key={i} className="text-sm text-charcoal/80 whitespace-nowrap">{line}</p>
          ))
        ) : (
          <p className="text-sm text-charcoal/80 truncate">{item.value}</p>
        )}
      </div>
    </motion.div>
  )

  if (item.href) {
    return (
      <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}>
        {content}
      </a>
    )
  }

  return content
}

export default function Contact({ className = '' }) {
  const { t, lang } = useLanguage()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  })

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
  }

  const contactInfo = [
    {
      icon: FaWhatsapp,
      title: t('contact.whatsapp'),
      value: siteConfig.contact.phone,
      href: 'https://wa.me/15551234567',
      tint: 'bg-green-50 text-green-600',
      hoverTint: 'hover:bg-green-100',
    },
    {
      icon: Phone,
      title: t('contact.phone'),
      value: siteConfig.contact.phone,
      href: `tel:${siteConfig.contact.phone}`,
      tint: 'bg-gold/10 text-gold',
      hoverTint: 'hover:bg-gold/20',
    },
    {
      icon: Mail,
      title: t('contact.email'),
      value: siteConfig.contact.email,
      href: `mailto:${siteConfig.contact.email}`,
      tint: 'bg-blue-50 text-blue-600',
      hoverTint: 'hover:bg-blue-100',
    },
    {
      icon: MapPin,
      title: t('contact.address'),
      value: siteConfig.contact.address[lang],
      tint: 'bg-rose/10 text-rose',
      hoverTint: 'hover:bg-rose/20',
    },
    {
      icon: Clock,
      title: t('contact.hours'),
      value: siteConfig.contact.hours[lang],
      tint: 'bg-ivory text-charcoal/80',
      hoverTint: 'hover:bg-champagne/30',
    },
  ]

  return (
    <section id="contact" className={`relative bg-warm-white py-24 lg:py-32 overflow-hidden ${className}`}>
      <div className="absolute top-0 right-0 w-1/2 h-full bg-champagne/10 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 lg:mb-20"
        >
          <span className="inline-block text-gold text-xs uppercase tracking-[0.25em] font-medium mb-4">
            {t('sections.contact')}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-charcoal leading-tight">
            {t('sections.contactTitle')}
          </h2>
          <p className="text-charcoal/50 text-base lg:text-lg max-w-xl mx-auto mt-4 leading-relaxed">
            Take the first step toward your dream smile. We'll get back to you within 24 hours.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-start">
          <motion.form
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            onSubmit={handleSubmit}
            className="lg:col-span-3 bg-white rounded-3xl p-8 lg:p-10 luxury-shadow"
          >
            <div className="grid sm:grid-cols-2 gap-8">
              <FloatingLabelInput id="contact-name" label={t('form.name')} value={formData.name} onChange={handleChange('name')} />
              <FloatingLabelInput id="contact-email" label={t('form.email')} type="email" value={formData.email} onChange={handleChange('email')} />
              <FloatingLabelInput id="contact-phone" label={t('form.phone')} type="tel" value={formData.phone} onChange={handleChange('phone')} />
              <FloatingLabelInput id="contact-service" label={t('form.service')} component="select" options={serviceOptions} value={formData.service} onChange={handleChange('service')} />
            </div>
            <div className="mt-8">
              <FloatingLabelInput id="contact-message" label={t('form.message')} component="textarea" placeholder={t('form.placeholder')} value={formData.message} onChange={handleChange('message')} />
            </div>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="mt-10 w-full gold-gradient text-charcoal font-medium text-sm uppercase tracking-[0.15em] py-4 px-8 rounded-full flex items-center justify-center gap-3 transition-shadow hover:shadow-[0_8px_30px_rgba(201,169,110,0.35)]"
            >
              <Send size={16} />
              {t('form.submit')}
            </motion.button>
          </motion.form>

          <div className="lg:col-span-2 space-y-4">
            {contactInfo.map((item, i) => (
              <ContactCard key={item.title} item={item} index={i} />
            ))}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="rounded-2xl overflow-hidden luxury-shadow h-48 lg:h-56 bg-stone/20 flex items-center justify-center"
            >
              <div className="text-center">
                <MapPin size={28} className="mx-auto text-gold/60 mb-2" />
                <p className="text-xs text-charcoal/40 uppercase tracking-[0.12em]">{t('contact.address')}</p>
                <p className="text-sm text-charcoal/60 mt-1">{siteConfig.contact.address[lang]}</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

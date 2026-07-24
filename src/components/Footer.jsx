import { motion } from 'framer-motion'
import { FaInstagram, FaFacebook, FaYoutube, FaWhatsapp, FaTiktok } from 'react-icons/fa'
import { useLanguage } from '../context/LanguageContext'
import { siteConfig } from '../data/siteData'

const quickLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Before & After', href: '#before-after' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

const socialLinks = [
  { icon: FaInstagram, href: 'https://www.instagram.com/odsilviaprada', label: 'Instagram' },
  { icon: FaFacebook, href: '#', label: 'Facebook' },
  { icon: FaYoutube, href: '#', label: 'YouTube' },
  { icon: FaWhatsapp, href: 'https://wa.me/15551234567', label: 'WhatsApp' },
  { icon: FaTiktok, href: '#', label: 'TikTok' },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

function FooterColumn({ title, children }) {
  return (
    <motion.div variants={itemVariants}>
      <h4 className="text-charcoal font-serif text-lg mb-5">{title}</h4>
      {children}
    </motion.div>
  )
}

export default function Footer({ className = '' }) {
  const { t, lang, setLang } = useLanguage()

  const handleNav = (e, href) => {
    e.preventDefault()
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const contactDetails = [
    { label: t('contact.phone'), value: siteConfig.contact.phone },
    { label: t('contact.email'), value: siteConfig.contact.email },
    { label: t('contact.address'), value: siteConfig.contact.address[lang] },
  ]

  return (
    <footer className={`bg-warm-white border-t border-gold/20 ${className}`}>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24"
      >
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          <motion.div variants={itemVariants}>
            <button onClick={scrollToTop} className="text-left">
              <h3 className="text-2xl lg:text-3xl font-serif text-charcoal tracking-wide">Silvia Prada</h3>
              <p className="text-gold text-sm font-sans tracking-[0.2em] uppercase mt-1">Diseño de Sonrisa</p>
            </button>
            <p className="text-charcoal/50 text-sm leading-relaxed mt-6 max-w-xs">
              {t('footer.tagline')}
            </p>
          </motion.div>

          <FooterColumn title={t('footer.quickLinks')}>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNav(e, link.href)}
                    className="text-charcoal/50 text-sm hover:text-gold transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </FooterColumn>

          <FooterColumn title={t('footer.contactInfo')}>
            <ul className="space-y-3">
              {contactDetails.map((item) => (
                <li key={item.label}>
                  <span className="text-charcoal/30 text-xs uppercase tracking-[0.12em] block">{item.label}</span>
                  <span className="text-charcoal/60 text-sm whitespace-pre-line">{item.value}</span>
                </li>
              ))}
            </ul>
          </FooterColumn>

          <FooterColumn title={t('footer.followUs')}>
            <div className="flex flex-wrap gap-3 mb-6">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith('http') ? '_blank' : undefined}
                    rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    aria-label={social.label}
                    className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center text-gold hover:gold-gradient hover:text-charcoal transition-all duration-300"
                  >
                    <Icon size={16} />
                  </a>
                )
              })}
            </div>
            <p className="text-charcoal/30 text-xs uppercase tracking-[0.12em] mb-1">{t('footer.bookDirectly')}</p>
            <a
              href="https://wa.me/15551234567"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-green-600 hover:text-green-700 transition-colors"
            >
              <FaWhatsapp size={16} />
              {siteConfig.contact.phone}
            </a>
          </FooterColumn>
        </div>

        <motion.div
          variants={itemVariants}
          className="mt-16 pt-8 border-t border-champagne/30 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="text-charcoal/30 text-xs">
            &copy; 2026 Silvia Prada. {t('footer.rights')}
          </p>
          <div className="flex items-center gap-4">
            <p className="text-charcoal/40 text-sm signature-font">
              Dra. Silvia Prada
            </p>
            <button
              onClick={() => setLang(lang === 'en' ? 'es' : 'en')}
              className="text-xs uppercase tracking-[0.15em] font-medium text-gold hover:text-charcoal transition-colors border border-gold/30 rounded-full px-3 py-1"
            >
              {lang === 'en' ? 'ES' : 'EN'}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </footer>
  )
}

import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'

export default function FloatingWhatsApp({ className = '' }) {
  return (
    <motion.a
      href="https://wa.me/15551234567"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.5, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed bottom-6 right-6 z-50 group ${className}`}
      aria-label="Book via WhatsApp"
    >
      <motion.div
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="w-14 h-14 rounded-full bg-green-500 shadow-[0_4px_24px_rgba(34,197,94,0.4)] flex items-center justify-center text-white transition-shadow duration-300 group-hover:shadow-[0_8px_32px_rgba(34,197,94,0.55)]"
      >
        <FaWhatsapp size={26} />
      </motion.div>
      <span className="absolute right-16 top-1/2 -translate-y-1/2 bg-charcoal text-warm-white text-xs font-sans whitespace-nowrap px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        Book via WhatsApp
      </span>
    </motion.a>
  )
}

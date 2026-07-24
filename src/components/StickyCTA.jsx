import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone } from 'lucide-react'

export default function StickyCTA({ className = '' }) {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.8)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleClick = () => {
    const el = document.querySelector('#contact')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className={`fixed bottom-0 left-0 right-0 z-40 md:hidden ${className}`}
        >
          <button
            onClick={handleClick}
            className="w-full gold-gradient text-charcoal font-medium text-sm uppercase tracking-[0.15em] py-4 px-6 flex items-center justify-center gap-3 shadow-[0_-4px_24px_rgba(0,0,0,0.08)]"
          >
            <Phone size={16} />
            Book Your Appointment
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

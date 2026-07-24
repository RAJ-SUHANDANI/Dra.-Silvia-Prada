import { useState, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import { beforeAfterData } from '../data/siteData'
import { useLanguage } from '../context/LanguageContext'

const beforeImages = [
  '/images/after-1.jpg',
  '/images/after-2.jpg',
  '/images/after-3.jpg',
  '/images/after-4.jpg',
  '/images/after-5.jpg',
  '/images/after-6.jpg',
  '/images/after-7.jpg',
  '/images/after-1.jpg',
]

const afterImages = [
  '/images/after-2.jpg',
  '/images/after-3.jpg',
  '/images/after-4.jpg',
  '/images/after-5.jpg',
  '/images/after-6.jpg',
  '/images/after-7.jpg',
  '/images/after-1.jpg',
  '/images/after-2.jpg',
]

function BeforeAfterSlider({ before, after, title }) {
  const [sliderPos, setSliderPos] = useState(50)
  const containerRef = useRef(null)
  const dragging = useRef(false)

  const updatePosition = useCallback((e) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = ('touches' in e ? e.touches[0].clientX : e.clientX) - rect.left
    const pos = Math.max(0, Math.min(100, (x / rect.width) * 100))
    setSliderPos(pos)
  }, [])

  const handleStart = (e) => {
    dragging.current = true
    updatePosition(e)
  }

  const handleMove = (e) => {
    if (!dragging.current) return
    updatePosition(e)
  }

  const handleEnd = () => {
    dragging.current = false
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden cursor-ew-resize select-none group"
      onMouseDown={handleStart}
      onMouseMove={handleMove}
      onMouseUp={handleEnd}
      onMouseLeave={handleEnd}
      onTouchStart={handleStart}
      onTouchMove={handleMove}
      onTouchEnd={handleEnd}
    >
      <img
        src={after}
        alt={`${title} - After`}
        className="absolute inset-0 w-full h-full object-cover"
        loading="lazy"
      />
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${sliderPos}%` }}
      >
        <img
          src={before}
          alt={`${title} - Before`}
          className="absolute top-0 left-0 w-full h-full object-cover"
          style={{ width: `${100 / (sliderPos / 100)}%`, maxWidth: 'none' }}
          loading="lazy"
        />
      </div>

      <div
        className="absolute top-0 bottom-0 w-1 bg-warm-white shadow-lg"
        style={{ left: `${sliderPos}%`, transform: 'translateX(-50%)' }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full gold-gradient flex items-center justify-center shadow-xl">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-charcoal">
            <path d="M6 4L2 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M10 4L14 8L10 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>

      <div className="absolute top-4 left-4 bg-charcoal/60 backdrop-blur-sm text-warm-white text-[10px] uppercase tracking-[0.15em] px-3 py-1 rounded-full">
        Before
      </div>
      <div className="absolute top-4 right-4 bg-gold/80 backdrop-blur-sm text-charcoal text-[10px] uppercase tracking-[0.15em] px-3 py-1 rounded-full">
        After
      </div>
    </div>
  )
}

export default function BeforeAfter({ className = '' }) {
  const { lang } = useLanguage()
  return (
    <section id="before-after" className={`py-24 lg:py-36 bg-warm-white ${className}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm uppercase tracking-[0.25em] font-medium">Transformations</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-charcoal mt-4">
            Real Smiles, <span className="gold-text">Real Results</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {beforeAfterData.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group"
            >
              <BeforeAfterSlider
                before={beforeImages[i % beforeImages.length]}
                after={afterImages[i % afterImages.length]}
                title={item.title[lang]}
              />
              <div className="mt-5">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-lg font-serif text-charcoal">{item.title[lang]}</h3>
                  <span className="shrink-0 text-xs text-gold font-medium uppercase tracking-[0.1em] bg-gold/5 px-3 py-1 rounded-full">
                    {item.duration[lang]}
                  </span>
                </div>
                <p className="text-charcoal/60 text-sm mt-2 leading-relaxed">{item.description[lang]}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
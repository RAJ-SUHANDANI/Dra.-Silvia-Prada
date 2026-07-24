import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'María Fernanda González',
    treatment: 'Smile Makeover',
    text: 'Nunca imaginé que recuperar la confianza en mi sonrisa sería tan transformador. El equipo entendió exactamente lo que quería y el resultado superó todas mis expectativas.',
    rating: 5,
  },
  {
    name: 'Ana Lucía Martínez',
    treatment: 'Veneers',
    text: 'La atención al detalle es impresionante. Mis carillas se sienten naturales y han cambiado completamente mi forma de sonreír. Un proceso impecable de principio a fin.',
    rating: 5,
  },
  {
    name: 'Carolina Ramírez',
    treatment: 'Facial Aesthetics',
    text: 'Los tratamientos faciales son una obra de arte. Los resultados son sutiles pero notables — exactamente lo que buscaba. Me siento renovada sin verme diferente.',
    rating: 5,
  },
  {
    name: 'Valentina Torres',
    treatment: 'Lip Enhancement',
    text: 'Siempre temí que los labios se vieran artificiales, pero el resultado es natural y hermoso. La técnica y el cuidado durante todo el proceso fueron excepcionales.',
    rating: 5,
  },
  {
    name: 'Sofía Herrera',
    treatment: 'Botox Treatment',
    text: 'Profesionalismo y calidez en cada visita. Los resultados son naturales y la experiencia es siempre cómoda. Recomiendo este lugar a todas mis amigas.',
    rating: 5,
  },
  {
    name: 'Paula Castillo',
    treatment: 'Smile Design',
    text: 'Mi sonrisa siempre fue mi inseguridad, ahora es lo que más me gusta de mí. El diseño de sonrisa cambió no solo mis dientes, sino mi forma de verme a mí misma.',
    rating: 5,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

function getInitials(name) {
  return name.split(' ').map(w => w[0]).join('').slice(0, 2);
}

function TestimonialCard({ testimonial }) {
  return (
    <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg border border-[#E8D5C4]/20 h-full flex flex-col">
      <Quote className="text-[#C9A96E]/30 mb-4" size={32} />
      <p className="font-['Inter'] text-[#2C2C2C]/80 text-sm md:text-base leading-relaxed flex-1 italic">
        "{testimonial.text}"
      </p>
      <div className="flex gap-1 mt-4 mb-4">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} size={16} className="text-[#C9A96E] fill-[#C9A96E]" />
        ))}
      </div>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-[#C9A96E] flex items-center justify-center text-white text-sm font-semibold font-['Inter']">
          {getInitials(testimonial.name)}
        </div>
        <div>
          <h4 className="font-['Playfair_Display'] text-[#2C2C2C] text-sm font-semibold">{testimonial.name}</h4>
          <p className="font-['Inter'] text-[#C9A96E] text-xs">{testimonial.treatment}</p>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const [currentPage, setCurrentPage] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef(null);
  const [visibleCount, setVisibleCount] = useState(3);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      if (w < 640) setVisibleCount(1);
      else if (w < 1024) setVisibleCount(2);
      else setVisibleCount(3);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const totalPages = Math.ceil(testimonials.length / visibleCount);

  const goNext = useCallback(() => {
    setCurrentPage((prev) => (prev + 1) % totalPages);
  }, [totalPages]);

  const goPrev = useCallback(() => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
  }, [totalPages]);

  useEffect(() => {
    if (isPaused || totalPages <= 1) return;
    intervalRef.current = setInterval(goNext, 5000);
    return () => clearInterval(intervalRef.current);
  }, [isPaused, goNext, totalPages]);

  const visible = testimonials.slice(currentPage * visibleCount, currentPage * visibleCount + visibleCount);

  return (
    <section
      className="py-20 md:py-32 bg-[#FDF8F5]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="font-['Inter'] text-[#C9A96E] tracking-[0.2em] uppercase text-xs md:text-sm">Testimonials</span>
          <h2 className="font-['Playfair_Display'] text-3xl md:text-5xl text-[#2C2C2C] mt-3 leading-tight">
            What Our Patients Say
          </h2>
          <div className="w-16 h-[2px] bg-[#C9A96E] mx-auto mt-6" />
        </motion.div>

        <div className="relative">
          {totalPages > 1 && (
            <>
              <button onClick={goPrev} className="absolute -left-2 md:-left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-[#2C2C2C]/60 hover:text-[#C9A96E] transition-colors hidden md:flex">
                <ChevronLeft size={20} />
              </button>
              <button onClick={goNext} className="absolute -right-2 md:-right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-[#2C2C2C]/60 hover:text-[#C9A96E] transition-colors hidden md:flex">
                <ChevronRight size={20} />
              </button>
            </>
          )}

          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {visible.map((t) => (
                <motion.div key={t.name} variants={itemVariants}>
                  <TestimonialCard testimonial={t} />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {totalPages > 1 && (
          <div className="flex justify-center gap-2 mt-10">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  i === currentPage ? 'bg-[#C9A96E] w-6' : 'bg-[#E8D5C4] hover:bg-[#C9A96E]/50'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
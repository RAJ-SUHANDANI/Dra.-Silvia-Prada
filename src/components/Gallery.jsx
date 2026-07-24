import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const images = [
  { id: 1, src: '/images/after-1.jpg', title: 'Porcelain Veneers', category: 'Veneers' },
  { id: 2, src: '/images/after-2.jpg', title: 'Smile Makeover', category: 'Smile Design' },
  { id: 3, src: '/images/after-3.jpg', title: 'Lip Enhancement', category: 'Lips' },
  { id: 4, src: '/images/after-4.jpg', title: 'Whitening Treatment', category: 'Treatments' },
  { id: 5, src: '/images/after-5.jpg', title: 'Botox Procedure', category: 'Treatments' },
  { id: 6, src: '/images/after-6.jpg', title: 'Lip Filler Results', category: 'Lips' },
  { id: 7, src: '/images/after-7.jpg', title: 'Hydration Therapy', category: 'Lips' },
  { id: 8, src: '/images/after-1.jpg', title: 'Smile Design Consultation', category: 'Smile Design' },
  { id: 9, src: '/images/after-2.jpg', title: 'Veneer Placement', category: 'Veneers' },
  { id: 10, src: '/images/after-3.jpg', title: 'Aesthetic Consultation', category: 'Smile Design' },
  { id: 11, src: '/images/after-4.jpg', title: 'Complete Restoration', category: 'Veneers' },
  { id: 12, src: '/images/after-5.jpg', title: 'Teeth Whitening', category: 'Treatments' },
];

const categories = ['All', 'Smile Design', 'Veneers', 'Lips', 'Treatments'];

const masonryHeights = ['h-72', 'h-96', 'h-80', 'h-64', 'h-88', 'h-72', 'h-96', 'h-64', 'h-80', 'h-72', 'h-88', 'h-80'];

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const filtered = activeFilter === 'All'
    ? images
    : images.filter(img => img.category === activeFilter);

  const openLightbox = (image) => {
    const idx = filtered.findIndex(img => img.id === image.id);
    setCurrentIndex(idx);
    setSelectedImage(image);
  };

  const closeLightbox = () => setSelectedImage(null);

  const goNext = useCallback(() => {
    const next = (currentIndex + 1) % filtered.length;
    setCurrentIndex(next);
    setSelectedImage(filtered[next]);
  }, [currentIndex, filtered]);

  const goPrev = useCallback(() => {
    const prev = (currentIndex - 1 + filtered.length) % filtered.length;
    setCurrentIndex(prev);
    setSelectedImage(filtered[prev]);
  }, [currentIndex, filtered]);

  useEffect(() => {
    if (!selectedImage) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedImage, goNext, goPrev]);

  return (
    <section className="py-20 md:py-32 bg-[#FAFAF8]">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="font-['Inter'] text-[#C9A96E] tracking-[0.2em] uppercase text-xs md:text-sm">Our Portfolio</span>
          <h2 className="font-['Playfair_Display'] text-3xl md:text-5xl text-[#2C2C2C] mt-3 leading-tight">
            Transformations
          </h2>
          <div className="w-16 h-[2px] bg-[#C9A96E] mx-auto mt-6" />
        </motion.div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`font-['Inter'] text-sm px-5 py-2 rounded-full border transition-all duration-300 ${
                activeFilter === cat
                  ? 'bg-[#C9A96E] text-white border-[#C9A96E]'
                  : 'bg-transparent text-[#2C2C2C]/60 border-[#2C2C2C]/20 hover:border-[#C9A96E]/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((image, i) => (
              <motion.div
                key={image.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className={`inline-block w-full break-inside-avoid cursor-pointer group relative overflow-hidden rounded-2xl ${masonryHeights[i % masonryHeights.length]}`}
                onClick={() => openLightbox(image)}
              >
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2C2C2C]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-end p-6">
                  <div>
                    <span className="font-['Inter'] text-white/80 text-xs uppercase tracking-wider">{image.category}</span>
                    <h3 className="font-['Playfair_Display'] text-white text-lg mt-1">{image.title}</h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#2C2C2C]/95 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 text-white/80 hover:text-white transition-colors z-10"
            >
              <X size={28} />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); goPrev(); }}
              className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-white/80 hover:text-white transition-colors z-10"
            >
              <ChevronLeft size={36} />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); goNext(); }}
              className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-white/80 hover:text-white transition-colors z-10"
            >
              <ChevronRight size={36} />
            </button>

            <motion.div
              key={selectedImage.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-4xl w-full max-h-[85vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage.src}
                alt={selectedImage.title}
                className="w-full max-h-[75vh] object-contain rounded-2xl"
              />
              <div className="mt-4 text-center">
                <span className="font-['Inter'] text-[#C9A96E] text-xs uppercase tracking-wider">{selectedImage.category}</span>
                <h3 className="font-['Playfair_Display'] text-white text-xl mt-1">{selectedImage.title}</h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
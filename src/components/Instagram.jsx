import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { FaInstagram } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';

const posts = [
  {
    image: '/images/after-1.jpg',
    caption: 'Transformación completa con carillas de porcelana. Resultados que hablan por sí solos. ✨',
    likes: 342,
  },
  {
    image: '/images/after-2.jpg',
    caption: 'La hidratación profunda es clave para unos labios saludables y voluminosos. 💧',
    likes: 287,
  },
  {
    image: '/images/after-3.jpg',
    caption: 'Cada sonrisa cuenta una historia. La tuya merece ser perfecta. 🦷',
    likes: 456,
  },
  {
    image: '/images/after-4.jpg',
    caption: 'Blanqueamiento profesional: el regalo de una sonrisa radiante. ✨',
    likes: 198,
  },
  {
    image: '/images/after-5.jpg',
    caption: 'Armonía facial con rellenos de labios. Natural, sutil, hermoso. 🌸',
    likes: 523,
  },
  {
    image: '/images/after-6.jpg',
    caption: 'Diseño de sonrisa: donde la ciencia encuentra el arte. ✨',
    likes: 371,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export default function Instagram() {
  const { lang, t } = useLanguage()
  return (
    <section className="py-20 md:py-32 bg-[#F5EDE6]">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="font-['Inter'] text-[#C9A96E] tracking-[0.2em] uppercase text-xs md:text-sm">Follow Us</span>
          <h2 className="font-['Playfair_Display'] text-3xl md:text-5xl text-[#2C2C2C] mt-3 leading-tight">
            From Our Studio
          </h2>
          <div className="w-16 h-[2px] bg-[#C9A96E] mx-auto mt-6" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4"
        >
          {posts.map((post, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300"
            >
              <div className="relative overflow-hidden aspect-square">
                <img
                  src={post.image}
                  alt={post.caption}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute inset-0 bg-[#2C2C2C]/50 flex items-center justify-center"
                >
                  <div className="flex items-center gap-2 text-white">
                    <Heart size={22} className="fill-white" />
                    <span className="font-['Inter'] text-lg font-semibold">{post.likes}</span>
                  </div>
                </motion.div>
              </div>
              <div className="p-3 md:p-4">
                <p className="font-['Inter'] text-[#2C2C2C]/70 text-xs md:text-sm leading-relaxed line-clamp-2">
                  {post.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a
            href="https://www.instagram.com/odsilviaprada"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#2C2C2C] text-white px-8 py-4 rounded-full font-['Inter'] text-sm font-medium hover:bg-[#C9A96E] transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            <FaInstagram size={20} />
            {t('sections.instagramFollow')}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
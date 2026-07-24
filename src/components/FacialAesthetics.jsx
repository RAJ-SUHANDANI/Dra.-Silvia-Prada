import { motion } from 'framer-motion';
import { Droplet, Sparkles, Zap, Activity } from 'lucide-react';

const services = [
  {
    icon: Droplet,
    title: 'Lip Fillers',
    desc: 'Enhance volume and definition with natural-looking results. Our precise technique restores youthful contour and balance to your lips.',
    image: '/images/after-5.jpg'
  },
  {
    icon: Sparkles,
    title: 'Lip Hydration',
    desc: 'Deep hydration therapy for supple, plump lips. A revitalizing treatment that nourishes and restores moisture for a radiant smile.',
    image: '/images/after-6.jpg'
  },
  {
    icon: Zap,
    title: 'Botox',
    desc: 'Expertly administered Botox to smooth fine lines and wrinkles. Achieve a refreshed, natural look that enhances your unique beauty.',
    image: '/images/after-7.jpg'
  },
  {
    icon: Activity,
    title: 'Botox for Bruxism',
    desc: 'Relieve jaw tension and prevent teeth grinding with targeted Botox. Find comfort and protect your smile while you sleep.',
    image: '/images/after-1.jpg'
  }
];

const cardVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { delay: 0.1 * i, duration: 0.7, ease: [0.16, 1, 0.3, 1] }
  })
};

export default function FacialAesthetics() {
  return (
    <section className="py-20 md:py-32 bg-[#F5EDE6] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
          >
            <span className="font-['Inter'] text-[#C9A96E] tracking-[0.2em] uppercase text-xs md:text-sm">Aesthetic Medicine</span>
            <h2 className="font-['Playfair_Display'] text-3xl md:text-5xl text-[#2C2C2C] mt-3 leading-tight">
              Facial <br />Aesthetics
            </h2>
            <p className="font-['Inter'] text-[#2C2C2C]/70 mt-4 text-base md:text-lg leading-relaxed max-w-md">
              Natural beauty through advanced aesthetic medicine. Every treatment is an artful collaboration between science and nature.
            </p>
            <div className="w-16 h-[2px] bg-[#C9A96E] mt-6" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-3"
          >
            <div className="space-y-3">
              <img src="/images/service-1.png" alt="Beauty" className="rounded-2xl w-full h-40 md:h-52 object-cover shadow-lg" />
              <img src="/images/service-2.png" alt="Aesthetics" className="rounded-2xl w-full h-28 md:h-36 object-cover shadow-lg" />
            </div>
            <div className="space-y-3 pt-6">
              <img src="/images/service-3.png" alt="Treatment" className="rounded-2xl w-full h-28 md:h-36 object-cover shadow-lg" />
              <img src="/images/service-4.png" alt="Results" className="rounded-2xl w-full h-40 md:h-52 object-cover shadow-lg" />
            </div>
          </motion.div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-50px' }}
                className="group relative bg-white/40 backdrop-blur-xl border border-white/60 rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-all duration-500"
              >
                <div className="w-14 h-14 rounded-xl bg-[#C9A96E]/10 flex items-center justify-center mb-5 group-hover:bg-[#C9A96E]/20 transition-colors duration-300">
                  <Icon className="text-[#C9A96E]" size={28} />
                </div>
                <h3 className="font-['Playfair_Display'] text-xl text-[#2C2C2C] mb-3">{service.title}</h3>
                <p className="font-['Inter'] text-[#2C2C2C]/70 text-sm leading-relaxed mb-5">{service.desc}</p>
                <a href="#" className="font-['Inter'] text-[#C9A96E] text-sm font-medium tracking-wide inline-flex items-center gap-2 group/link">
                  Learn More
                  <span className="transform transition-transform duration-300 group-hover/link:translate-x-1">→</span>
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
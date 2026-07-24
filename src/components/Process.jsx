import { motion, useInView } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import { useRef } from 'react';
import { processSteps } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';

function StepCard({ step, index, lang }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const isLeft = index % 2 === 0;

  return (
    <div ref={ref} className={`relative flex items-center w-full mb-16 md:mb-24 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'} flex-row`}>
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full md:w-[calc(50%-40px)] bg-[#FFFFF0] rounded-2xl p-6 md:p-8 shadow-lg border border-[#E8D5C4]/30 ml-12 md:ml-0"
      >
        <div className="flex items-center gap-4 mb-3">
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-center w-10 h-10 rounded-full bg-[#C9A96E] text-white text-sm font-bold"
          >
            {step.step}
          </motion.div>
          <CheckCircle className="text-[#C9A96E]" size={20} />
        </div>
        <h3 className="font-['Playfair_Display'] text-xl md:text-2xl text-[#2C2C2C] mb-2 tracking-tight">{step.title[lang]}</h3>
        <p className="font-['Inter'] text-[#2C2C2C]/70 leading-relaxed text-sm md:text-base">{step.description[lang]}</p>
      </motion.div>
    </div>
  );
}

export default function Process() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-200px' });
  const { lang, t } = useLanguage();

  return (
    <section className="py-20 md:py-32 bg-[#FDF8F5] overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="text-center mb-16 md:mb-24"
        >
          <span className="font-['Inter'] text-[#C9A96E] tracking-[0.2em] uppercase text-xs md:text-sm">{t('sections.process')}</span>
          <h2 className="font-['Playfair_Display'] text-3xl md:text-5xl text-[#2C2C2C] mt-3 leading-tight">
            {t('sections.processTitle')} <br className="hidden md:block" />{t('sections.processTitle2')}
          </h2>
          <div className="w-16 h-[2px] bg-[#C9A96E] mx-auto mt-6" />
        </motion.div>

        <div ref={ref} className="relative">
          <motion.div
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-8 md:left-1/2 md:-translate-x-1/2 top-0 w-[2px] bg-[#E8D5C4] origin-top"
            style={{ height: '100%' }}
          />

          {processSteps.map((step, index) => (
            <div key={step.step} className="relative">
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true }}
                className="absolute left-8 md:left-1/2 md:-translate-x-1/2 top-8 w-4 h-4 rounded-full bg-[#C9A96E] border-4 border-[#FDF8F5] z-10 -translate-x-1/2 md:translate-x-0"
                style={{ left: '32px', transform: 'translateX(-8px)' }}
              />
              <StepCard step={step} index={index} lang={lang} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
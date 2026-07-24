import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    q: 'How long does a smile makeover typically take?',
    a: 'The timeline varies depending on the procedures involved. A complete smile makeover usually spans 2 to 6 months, including consultation, digital planning, and treatment phases. We prioritize your comfort and schedule flexibility throughout the process.'
  },
  {
    q: 'Are dental veneers painful to apply?',
    a: 'Not at all. The procedure is minimally invasive and performed under local anesthesia. Most patients describe a mild sensation of pressure but no pain. We use advanced techniques to preserve your natural tooth structure while achieving stunning results.'
  },
  {
    q: 'How long do porcelain veneers last?',
    a: 'With proper care, porcelain veneers can last 10 to 15 years or longer. We recommend maintaining excellent oral hygiene, regular dental check-ups, and avoiding excessive force on the teeth to maximize their longevity.'
  },
  {
    q: 'What is the recovery time after Botox treatment?',
    a: 'There is minimal to no downtime with Botox. You can resume normal activities immediately after treatment, though we recommend avoiding strenuous exercise and lying down for the first 4 hours. Results begin to appear within a few days.'
  },
  {
    q: 'Is professional teeth whitening safe for sensitive teeth?',
    a: 'Yes, our professional whitening systems are designed with sensitivity in mind. We use desensitizing agents and carefully monitor the process to ensure your comfort. We also offer customized take-home kits for gentle, gradual results.'
  },
  {
    q: 'What makes lip fillers look natural?',
    a: 'The key is an artistic approach. We use precise micro-droplet injection techniques to enhance your natural lip shape rather than overfill. The goal is harmonious balance with your facial features, using premium hyaluronic acid fillers for beautiful, natural results.'
  },
  {
    q: 'Can Botox help with my teeth grinding?',
    a: 'Absolutely. Botox for bruxism relaxes the masseter muscles, reducing grinding and clenching. Patients report significant relief from jaw pain, headaches, and worn enamel. Results typically last 3 to 4 months and improve with regular treatment.'
  },
  {
    q: 'What should I expect during my first consultation?',
    a: 'Your first visit is about understanding your goals. We perform a comprehensive evaluation, discuss your concerns, take digital scans and photographs, and create a personalized treatment plan. There is no obligation, and we dedicate ample time to answer all your questions.'
  },
];

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { delay: 0.05 * i, duration: 0.5, ease: [0.16, 1, 0.3, 1] }
  }),
};

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section className="py-20 md:py-32 bg-[#FDF8F5]">
      <div className="max-w-3xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="font-['Inter'] text-[#C9A96E] tracking-[0.2em] uppercase text-xs md:text-sm">FAQ</span>
          <h2 className="font-['Playfair_Display'] text-3xl md:text-5xl text-[#2C2C2C] mt-3 leading-tight">
            Frequently Asked Questions
          </h2>
          <div className="w-16 h-[2px] bg-[#C9A96E] mx-auto mt-6" />
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-30px' }}
              className="bg-white rounded-xl border border-[#E8D5C4]/20 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <button
                onClick={() => toggle(i)}
                className="w-full flex items-center justify-between gap-4 p-5 md:p-6 text-left"
              >
                <span className="font-['Playfair_Display'] text-[#2C2C2C] text-base md:text-lg font-medium pr-4">
                  {faq.q}
                </span>
                <motion.div
                  animate={{ rotate: openIndex === i ? 45 : 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="flex-shrink-0 w-8 h-8 rounded-full bg-[#C9A96E]/10 flex items-center justify-center"
                >
                  <Plus size={18} className="text-[#C9A96E]" />
                </motion.div>
              </button>
              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 md:px-6 pb-5 md:pb-6">
                      <p className="font-['Inter'] text-[#2C2C2C]/70 leading-relaxed text-sm md:text-base">
                        {faq.a}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
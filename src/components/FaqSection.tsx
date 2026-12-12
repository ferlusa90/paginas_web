import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/clinicData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="preguntas"
      className="py-16 md:py-24 px-5 sm:px-8 bg-surface border-t border-ink/8"
    >
      <div className="max-w-4xl mx-auto">
        <div className="mb-10 md:mb-12">
          <p className="text-sm font-medium text-rose-deep mb-2">
            Información útil
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold text-ink leading-[1.1]">
            Preguntas frecuentes
          </h2>
        </div>

        <div className="divide-y divide-ink/10 border-t border-b border-ink/10">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="py-1">
                <button
                  type="button"
                  onClick={() => toggle(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="w-full py-5 flex items-center justify-between gap-4 text-left group"
                >
                  <span className="font-serif text-xl sm:text-2xl font-semibold text-ink group-hover:text-rose-deep transition-colors">
                    {item.question}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                    className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? 'bg-ink text-white border-ink'
                        : 'bg-ivory text-ink border-ink/15 group-hover:border-rose-deep/50'
                    }`}
                  >
                    <Plus className="w-4 h-4" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${item.id}`}
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      style={{ overflow: 'hidden' }}
                    >
                      <p className="pb-6 pr-10 text-sm sm:text-base text-muted leading-relaxed">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

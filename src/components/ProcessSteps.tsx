import { useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import { PROCESS_STEPS } from '../data/clinicData';

export function ProcessSteps() {
  const stepsRef = useRef<HTMLElement>(null);
  const [reachedStep, setReachedStep] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: stepsRef,
    offset: ['start 0.78', 'end 0.55'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const next = latest >= 0.78 ? 2 : latest >= 0.4 ? 1 : 0;
    setReachedStep((prev) => (prev === next ? prev : next));
  });

  return (
    <section
      id="proceso"
      ref={stepsRef}
      className="relative py-16 md:py-24 px-5 sm:px-8 bg-surface border-y border-ink/8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-12 md:mb-14">
          <p className="text-sm font-medium text-rose-deep mb-2">
            Cómo trabajamos
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold text-ink leading-[1.12]">
            Una evaluación médica clara antes de cada procedimiento
          </h2>
        </div>

        <div className="relative">
          {/* Línea de progreso horizontal en escritorio */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-6 left-6 right-6 h-[2px] bg-ink/10 overflow-hidden"
          >
            <motion.div
              style={
                prefersReducedMotion ? { scaleX: 1 } : { scaleX: smoothProgress }
              }
              className="origin-left w-full h-full bg-rose-deep"
            />
          </div>

          {/* Línea de progreso vertical en móvil */}
          <div
            aria-hidden="true"
            className="md:hidden absolute top-6 bottom-6 left-5 w-[2px] bg-ink/10 overflow-hidden"
          >
            <motion.div
              style={
                prefersReducedMotion ? { scaleY: 1 } : { scaleY: smoothProgress }
              }
              className="origin-top w-full h-full bg-rose-deep"
            />
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 relative">
            {PROCESS_STEPS.map((item, idx) => {
              const isReached = idx <= reachedStep;
              return (
                <motion.li
                  key={item.step}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.42,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="pl-14 md:pl-0 flex flex-col relative"
                >
                  <div className="absolute left-0 top-0 md:static md:mb-5 flex items-center">
                    <span
                      className={`w-11 h-11 md:w-12 md:h-12 rounded-full border font-serif text-xl font-semibold tabular-nums flex items-center justify-center transition-colors duration-300 ${
                        isReached
                          ? 'bg-rose-deep text-white border-rose-deep shadow-[0_10px_24px_-10px_rgba(181,88,120,0.7)]'
                          : 'bg-surface text-rose-deep border-ink/15'
                      }`}
                    >
                      {item.step}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-semibold text-ink mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-muted leading-relaxed">
                    {item.description}
                  </p>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

import { useState, useEffect, useCallback, useRef } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Check,
  MessageCircle,
  Camera,
} from 'lucide-react';
import { TREATMENTS, buildWhatsappUrl } from '../data/clinicData';

interface TreatmentsShowcaseProps {
  onRequestPreDiagnostico: (treatmentTitle: string) => void;
}

const AUTO_ADVANCE_MS = 6500;
const EASE_SMOOTH: [number, number, number, number] = [0.16, 1, 0.3, 1];

const slideVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? 22 : -22,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? -22 : 22,
  }),
};

export function TreatmentsShowcase({
  onRequestPreDiagnostico,
}: TreatmentsShowcaseProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'start 0.25'],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });
  const stageScale = useTransform(smoothScroll, [0, 1], [0.965, 1]);
  const stageY = useTransform(smoothScroll, [0, 1], [28, 0]);
  const stageOpacity = useTransform(smoothScroll, [0, 1], [0.65, 1]);

  const current = TREATMENTS[activeIndex];
  const autoplayActive = !isPaused && !isHovered;

  const goTo = useCallback(
    (nextIndex: number) => {
      const normalized = (nextIndex + TREATMENTS.length) % TREATMENTS.length;
      setDirection(normalized >= activeIndex ? 1 : -1);
      setActiveIndex(normalized);
    },
    [activeIndex]
  );

  const goNext = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % TREATMENTS.length);
  }, []);

  const goPrev = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + TREATMENTS.length) % TREATMENTS.length);
  }, []);

  useEffect(() => {
    if (!autoplayActive) return;
    const timer = window.setInterval(goNext, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [autoplayActive, goNext]);

  const handleSelectPreDiagnostico = () => {
    onRequestPreDiagnostico(current.title);
    const section = document.getElementById('pre-diagnostico');
    section?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="tratamientos"
      ref={sectionRef}
      className="py-16 md:py-24 px-5 sm:px-8 bg-ivory relative"
    >
      <span id="servicios" className="sr-only" aria-hidden="true" />

      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 md:mb-10">
          <div>
            <p className="text-sm font-medium text-rose-deep mb-2">
              Estética facial y salud ocular
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold text-ink leading-[1.08]">
              Tratamientos médicos
            </h2>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Tratamiento anterior"
              className="w-10 h-10 rounded-full border border-ink/14 bg-surface text-ink flex items-center justify-center hover:border-rose-deep hover:text-rose-deep transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Siguiente tratamiento"
              className="w-10 h-10 rounded-full border border-ink/14 bg-surface text-ink flex items-center justify-center hover:border-rose-deep hover:text-rose-deep transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={
                isPaused
                  ? 'Reanudar rotación de tratamientos'
                  : 'Pausar rotación de tratamientos'
              }
              className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-full border border-ink/14 bg-surface text-xs font-medium text-muted hover:text-ink hover:border-ink/25 transition-colors"
            >
              {isPaused ? (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>Reanudar</span>
                </>
              ) : (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>Pausar</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Selector de tratamientos"
          className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 no-scrollbar"
        >
          {TREATMENTS.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => goTo(idx)}
                className={`relative shrink-0 px-4 py-2.5 rounded-full text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-white'
                    : 'text-muted bg-surface border border-ink/10 hover:text-ink hover:border-ink/20'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-treatment-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-ink"
                  />
                )}
                <span className="relative z-10">{item.shortTitle}</span>
              </button>
            );
          })}
        </div>

        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : { scale: stageScale, y: stageY, opacity: stageOpacity }
          }
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocusCapture={() => setIsHovered(true)}
          onBlurCapture={() => setIsHovered(false)}
          className="rounded-3xl bg-surface border border-ink/10 shadow-[0_24px_55px_-28px_rgba(30,27,28,0.18)] overflow-hidden"
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.32, ease: EASE_SMOOTH }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.14}
              onDragEnd={(_event, info) => {
                if (info.offset.x < -50) goNext();
                if (info.offset.x > 50) goPrev();
              }}
              className="grid grid-cols-1 lg:grid-cols-12 items-stretch cursor-grab active:cursor-grabbing"
            >
              <div
                className={`lg:col-span-7 relative flex items-center justify-center overflow-hidden ${
                  current.imageMode === 'before-after'
                    ? 'bg-white p-4 sm:p-6 lg:p-8 min-h-[260px] sm:min-h-[340px] lg:min-h-[430px] border-b lg:border-b-0 lg:border-r border-ink/8'
                    : 'bg-blush/40 min-h-[260px] sm:min-h-[340px] lg:min-h-[430px]'
                }`}
              >
                <img
                  src={current.image}
                  alt={current.imageAlt}
                  className={
                    current.imageMode === 'before-after'
                      ? 'w-full h-full max-h-[380px] object-contain rounded-xl select-none pointer-events-none'
                      : 'w-full h-full object-cover object-center select-none pointer-events-none'
                  }
                />

                {current.imageMode === 'before-after' && (
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-ivory/95 border border-ink/10 text-xs font-medium text-ink shadow-xs">
                    Referencia clínica antes y después
                  </span>
                )}
              </div>

              <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-blush text-rose-deep text-xs font-semibold">
                      {current.category}
                    </span>
                    <span className="text-xs font-medium text-muted tabular-nums">
                      0{activeIndex + 1} / 0{TREATMENTS.length}
                    </span>
                  </div>

                  <h3 className="text-3xl sm:text-4xl font-semibold text-ink mb-3 leading-tight">
                    {current.title}
                  </h3>

                  <p className="text-sm sm:text-base text-muted leading-relaxed mb-6">
                    {current.description}
                  </p>

                  <ul className="space-y-2.5 pt-4 border-t border-ink/10">
                    {current.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-center gap-2.5 text-sm text-ink font-medium"
                      >
                        <span className="w-5 h-5 rounded-full bg-blush text-rose-deep flex items-center justify-center shrink-0">
                          <Check className="w-3.5 h-3.5" />
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-2.5 pt-2">
                  <motion.button
                    type="button"
                    onClick={handleSelectPreDiagnostico}
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.985 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 26 }}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-rose-deep text-white text-sm font-semibold hover:bg-ink transition-colors duration-200"
                  >
                    <Camera className="w-4 h-4" />
                    <span>Pre-diagnóstico para este tratamiento</span>
                  </motion.button>

                  <motion.a
                    href={buildWhatsappUrl(current.whatsappText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.985 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 26 }}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-surface text-ink border border-ink/14 text-sm font-medium hover:border-rose-deep/50 hover:bg-blush/50 transition-colors duration-200"
                  >
                    <MessageCircle className="w-4 h-4 text-rose-deep" />
                    <span>Consultar por WhatsApp</span>
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="h-[3px] w-full bg-ink/6 overflow-hidden">
            {autoplayActive ? (
              <motion.div
                key={`progress-${activeIndex}`}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: AUTO_ADVANCE_MS / 1000,
                  ease: 'linear',
                }}
                className="origin-left h-full bg-rose-deep"
              />
            ) : (
              <div
                className="h-full bg-rose/40 transition-all duration-300"
                style={{
                  width: `${((activeIndex + 1) / TREATMENTS.length) * 100}%`,
                }}
              />
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

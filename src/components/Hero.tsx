import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  ArrowUpRight,
  Sparkles,
  ShieldCheck,
  MapPin,
  ArrowDown,
} from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

const EASE_EDITORIAL: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    restDelta: 0.001,
  });

  const textY = useTransform(smoothProgress, [0, 1], [0, -36]);
  const textOpacity = useTransform(smoothProgress, [0, 0.85], [1, 0.35]);
  const portraitY = useTransform(smoothProgress, [0, 1], [0, 32]);
  const portraitScale = useTransform(smoothProgress, [0, 1], [1, 1.08]);
  const badgeY = useTransform(smoothProgress, [0, 1], [0, -24]);
  const cueOpacity = useTransform(smoothProgress, [0, 0.18], [1, 0]);

  return (
    <section
      id="inicio"
      ref={heroRef}
      className="relative pt-28 pb-16 md:pt-36 md:pb-24 px-5 sm:px-8 overflow-x-clip bg-ivory"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 w-[460px] h-[460px] rounded-full bg-blush/90 blur-3xl opacity-75"
      />

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative">
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : { y: textY, opacity: textOpacity }
          }
          className="lg:col-span-7 text-left"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface border border-ink/10 text-xs sm:text-sm text-muted mb-6"
          >
            <MapPin className="w-3.5 h-3.5 text-rose-deep shrink-0" />
            <span>Oftalmología y Estética en Santiago del Estero</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE_EDITORIAL }}
            className="text-4xl sm:text-5xl lg:text-[4rem] font-semibold text-ink leading-[1.06] mb-6"
          >
            Tu mirada,{' '}
            <span className="italic font-medium text-rose-deep">
              tu mejor versión.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: EASE_EDITORIAL }}
            className="text-base sm:text-lg text-muted leading-relaxed max-w-[54ch] mb-8"
          >
            Especialista en rejuvenecimiento de la mirada, armonización facial
            y control oftalmológico integral. Procedimientos médicos pensados
            para lograr resultados naturales que respetan tu expresión.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: EASE_EDITORIAL }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-10"
          >
            <motion.a
              href="#pre-diagnostico"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-rose-deep text-white text-sm sm:text-base font-semibold shadow-[0_14px_30px_-14px_rgba(181,88,120,0.65)] hover:bg-ink transition-colors duration-200"
            >
              <span>Solicitar pre-diagnóstico</span>
              <ArrowUpRight className="w-4 h-4" />
            </motion.a>

            <motion.a
              href="#tratamientos"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-surface text-ink border border-ink/14 text-sm sm:text-base font-medium hover:border-rose-deep/50 hover:bg-blush/50 transition-colors duration-200"
            >
              <span>Explorar tratamientos</span>
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.34 }}
            className="pt-6 border-t border-ink/10 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl"
          >
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-clinical shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-ink">
                  {CLINIC_INFO.institutionName}
                </p>
                <p className="text-xs text-muted">
                  {CLINIC_INFO.institutionSubtitle}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-rose-deep shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-ink">
                  Criterio médico oftalmológico
                </p>
                <p className="text-xs text-muted">
                  Atención en {CLINIC_INFO.address}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.14, ease: EASE_EDITORIAL }}
          className="lg:col-span-5 relative pb-5 lg:pb-6"
        >
          <div className="relative rounded-3xl overflow-hidden bg-surface border border-ink/10 shadow-[0_26px_60px_-24px_rgba(30,27,28,0.22)]">
            <div className="aspect-[4/5] overflow-hidden bg-blush/35">
              <motion.img
                src={CLINIC_INFO.doctorPortraitHd}
                alt={`${CLINIC_INFO.doctorName} junto a lámpara de hendidura en consultorio oftalmológico`}
                style={
                  prefersReducedMotion
                    ? undefined
                    : { y: portraitY, scale: portraitScale }
                }
                className="w-full h-full object-cover object-[60%_top]"
              />
            </div>
          </div>

          <motion.div
            style={prefersReducedMotion ? undefined : { y: badgeY }}
            className="relative lg:absolute -mt-8 mx-4 lg:mx-0 lg:mt-0 lg:-bottom-2 lg:-left-6 lg:right-8 rounded-2xl bg-surface/95 backdrop-blur-md border border-ink/10 p-4 sm:p-5 shadow-[0_18px_40px_-20px_rgba(30,27,28,0.25)]"
          >
            <p className="font-serif text-xl sm:text-2xl font-semibold text-ink leading-tight">
              {CLINIC_INFO.doctorName}
            </p>
            <p className="text-xs sm:text-sm text-rose-deep font-medium mt-0.5">
              {CLINIC_INFO.specialty}
            </p>
            <p className="text-xs text-muted mt-1">
              {CLINIC_INFO.institutionName}, {CLINIC_INFO.institutionSubtitle}
            </p>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        style={prefersReducedMotion ? undefined : { opacity: cueOpacity }}
        className="hidden lg:flex items-center justify-center gap-2 mt-10 text-xs font-medium text-muted"
      >
        <span>Desliza para conocer el enfoque médico</span>
        <motion.span
          animate={prefersReducedMotion ? undefined : { y: [0, 4, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-3.5 h-3.5 text-rose-deep" />
        </motion.span>
      </motion.div>
    </section>
  );
}

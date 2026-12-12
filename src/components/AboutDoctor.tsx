import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { CLINIC_INFO, DOCTOR_PILLARS } from '../data/clinicData';

interface StoryAct {
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  captionTitle: string;
  captionSubtitle: string;
  isPortrait?: boolean;
}

const STORY_ACTS: StoryAct[] = [
  {
    number: '01',
    title: DOCTOR_PILLARS[0].title,
    description: DOCTOR_PILLARS[0].description,
    image: CLINIC_INFO.doctorPortraitHd,
    imageAlt: `${CLINIC_INFO.doctorName} junto a lámpara de hendidura`,
    captionTitle: 'Oftalmología y Estética Oculofacial',
    captionSubtitle: 'Evaluación anatómica precisa de la región periocular',
    isPortrait: true,
  },
  {
    number: '02',
    title: DOCTOR_PILLARS[1].title,
    description: DOCTOR_PILLARS[1].description,
    image: '/images/botox.jpg',
    imageAlt: 'Procedimiento estético facial delicado',
    captionTitle: 'Armonización facial con resultados naturales',
    captionSubtitle: 'Dosis medidas para descansar el rostro sin rigidez',
  },
  {
    number: '03',
    title: DOCTOR_PILLARS[2].title,
    description: DOCTOR_PILLARS[2].description,
    image: '/images/control.jpg',
    imageAlt: 'Control oftalmológico clínico',
    captionTitle: `${CLINIC_INFO.institutionName}, ${CLINIC_INFO.institutionSubtitle}`,
    captionSubtitle: `Atención presencial en ${CLINIC_INFO.address}`,
  },
];

export function AboutDoctor() {
  const storyContainerRef = useRef<HTMLDivElement>(null);
  const [activeAct, setActiveAct] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: storyContainerRef,
    offset: ['start 0.25', 'end 0.75'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 28,
    restDelta: 0.001,
  });

  const imageScale = useTransform(smoothProgress, [0, 1], [1, 1.05]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const next = latest < 0.35 ? 0 : latest < 0.7 ? 1 : 2;
    setActiveAct((prev) => (prev === next ? prev : next));
  });

  const currentAct = STORY_ACTS[activeAct];

  const scrollToAct = (idx: number) => {
    const el = document.getElementById(`doctora-acto-${idx}`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section
      id="doctora"
      className="relative py-16 md:py-24 px-5 sm:px-8 bg-surface border-y border-ink/8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-10 lg:mb-14">
          <p className="text-sm font-medium text-rose-deep mb-2">
            Sobre la especialista
          </p>
          <h2 className="text-3xl sm:text-5xl font-semibold text-ink leading-[1.08] mb-4">
            Precisión que cuida tu expresión
          </h2>
          <p className="text-base text-muted leading-relaxed">
            La unión entre la oftalmología clínica y la estética facial permite
            tratar la región más expresiva del rostro con conocimiento
            anatómico real, priorizando el cuidado visual en cada paso.
          </p>
        </div>

        {/* Vista Scrollytelling Desktop */}
        <div
          ref={storyContainerRef}
          className="hidden lg:grid relative grid-cols-12 gap-12 items-start"
        >
          <div className="col-span-5">
            {STORY_ACTS.map((act, idx) => {
              const isActive = idx === activeAct;
              return (
                <button
                  key={act.number}
                  type="button"
                  id={`doctora-acto-${idx}`}
                  onClick={() => scrollToAct(idx)}
                  className="min-h-[56vh] w-full text-left flex flex-col justify-center cursor-pointer py-8 first:pt-2 last:pb-6"
                >
                  <motion.div
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : {
                            opacity: isActive ? 1 : 0.38,
                            x: isActive ? 0 : -6,
                          }
                    }
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className={`pl-6 border-l-2 transition-colors duration-300 ${
                      isActive ? 'border-rose-deep' : 'border-ink/12'
                    }`}
                  >
                    <span className="font-serif text-2xl font-semibold text-rose-deep tabular-nums">
                      {act.number}
                    </span>
                    <h3 className="text-2xl xl:text-3xl font-semibold text-ink mt-1.5 mb-3 leading-snug">
                      {act.title}
                    </h3>
                    <p className="text-base text-muted leading-relaxed">
                      {act.description}
                    </p>
                  </motion.div>
                </button>
              );
            })}
          </div>

          <div className="col-span-7 sticky top-24 h-fit">
            <div className="rounded-3xl bg-ivory border border-ink/10 shadow-[0_24px_55px_-28px_rgba(30,27,28,0.2)] overflow-hidden">
              <div className="px-6 py-4 bg-surface border-b border-ink/8 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-semibold text-rose-deep tabular-nums">
                    {currentAct.number} / 03
                  </span>
                  <span className="text-xs text-muted">
                    Enfoque clínico de la {CLINIC_INFO.doctorName}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  {STORY_ACTS.map((act, idx) => (
                    <button
                      key={act.number}
                      type="button"
                      onClick={() => scrollToAct(idx)}
                      aria-label={`Ver etapa ${act.number}: ${act.title}`}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        idx === activeAct
                          ? 'w-7 bg-rose-deep'
                          : 'w-2 bg-ink/15 hover:bg-rose-deep/50'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="relative h-[430px] xl:h-[470px] overflow-hidden bg-blush/35">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentAct.number}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full h-full"
                  >
                    <motion.img
                      src={currentAct.image}
                      alt={currentAct.imageAlt}
                      style={
                        prefersReducedMotion ? undefined : { scale: imageScale }
                      }
                      className={`w-full h-full object-cover ${
                        currentAct.isPortrait
                          ? 'object-[50%_20%]'
                          : 'object-center'
                      }`}
                    />
                  </motion.div>
                </AnimatePresence>

                <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-ink/82 via-ink/38 to-transparent text-white">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentAct.captionTitle}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.26 }}
                    >
                      <p className="font-serif text-2xl font-semibold leading-tight">
                        {currentAct.captionTitle}
                      </p>
                      <p className="text-sm text-white/85 mt-1">
                        {currentAct.captionSubtitle}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              <div className="h-[3px] w-full bg-ink/8 overflow-hidden">
                <motion.div
                  style={{ scaleX: smoothProgress }}
                  className="origin-left h-full bg-rose-deep"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Vista Móvil apilada sin sticky */}
        <div className="lg:hidden space-y-8">
          {STORY_ACTS.map((act) => (
            <motion.article
              key={act.number}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-3xl bg-ivory border border-ink/10 overflow-hidden"
            >
              <div className="aspect-[4/3] overflow-hidden bg-blush/35">
                <img
                  src={act.image}
                  alt={act.imageAlt}
                  className={`w-full h-full object-cover ${
                    act.isPortrait ? 'object-[50%_20%]' : 'object-center'
                  }`}
                />
              </div>
              <div className="p-5 sm:p-6">
                <span className="font-serif text-2xl font-semibold text-rose-deep tabular-nums">
                  {act.number}
                </span>
                <h3 className="text-2xl font-semibold text-ink mt-1 mb-2">
                  {act.title}
                </h3>
                <p className="text-sm sm:text-base text-muted leading-relaxed">
                  {act.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

const CHAPTERS = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'doctora', label: 'Filosofía' },
  { id: 'tratamientos', label: 'Tratamientos' },
  { id: 'proceso', label: 'Proceso' },
  { id: 'pre-diagnostico', label: 'Pre-Diagnóstico' },
  { id: 'ubicacion', label: 'Consultorio' },
];

export function StoryProgressRail() {
  const [activeId, setActiveId] = useState<string>('inicio');
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sections = CHAPTERS.map((ch) => document.getElementById(ch.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-32% 0px -48% 0px',
        threshold: [0.05, 0.2, 0.4, 0.65],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <aside
      aria-label="Capítulos de la página"
      className="hidden xl:flex fixed left-5 top-1/2 -translate-y-1/2 z-30 items-stretch gap-3 pointer-events-auto"
    >
      <div className="relative w-[2px] bg-ink/10 rounded-full overflow-hidden my-2">
        <motion.div
          style={{ scaleY: smoothProgress }}
          className="origin-top w-full h-full bg-rose-deep"
        />
      </div>

      <nav className="flex flex-col gap-2.5 py-1">
        {CHAPTERS.map((chapter) => {
          const isActive = activeId === chapter.id;
          return (
            <a
              key={chapter.id}
              href={`#${chapter.id}`}
              className="group relative flex items-center gap-2.5 py-0.5 text-xs transition-colors"
            >
              <span className="relative flex items-center justify-center w-2.5 h-2.5">
                {isActive && (
                  <motion.span
                    layoutId="story-rail-active"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-rose-deep"
                  />
                )}
                <span
                  className={`w-1.5 h-1.5 rounded-full transition-colors ${
                    isActive
                      ? 'bg-rose-deep'
                      : 'bg-ink/25 group-hover:bg-rose-deep/65'
                  }`}
                />
              </span>
              <span
                className={`px-2 py-0.5 rounded-full transition-all duration-200 ${
                  isActive
                    ? 'font-semibold text-ink bg-ivory/90 backdrop-blur-xs 2xl:bg-transparent opacity-0 group-hover:opacity-100 2xl:opacity-100 -translate-x-1 group-hover:translate-x-0 2xl:translate-x-0'
                    : 'font-medium text-muted bg-ivory/90 backdrop-blur-xs opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0'
                }`}
              >
                {chapter.label}
              </span>
            </a>
          );
        })}
      </nav>
    </aside>
  );
}

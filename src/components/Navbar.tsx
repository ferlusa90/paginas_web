import { useState, useEffect } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Menu, X, Calendar } from 'lucide-react';
import { CLINIC_INFO, buildWhatsappUrl } from '../data/clinicData';
import { LogoMark } from './LogoMark';

const NAV_LINKS = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#doctora', label: 'La Doctora' },
  { href: '#tratamientos', label: 'Tratamientos' },
  { href: '#pre-diagnostico', label: 'Pre-Diagnóstico' },
  { href: '#preguntas', label: 'Preguntas' },
  { href: '#ubicacion', label: 'Consultorio' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'bg-ivory/92 backdrop-blur-md border-b border-ink/8 shadow-[0_6px_24px_-16px_rgba(30,27,28,0.18)]'
          : 'bg-ivory/75 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <motion.div
        style={{ scaleX }}
        className="origin-left h-[2px] w-full bg-gradient-to-r from-rose via-rose-deep to-champagne"
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-4">
        <a
          href="#inicio"
          className="flex items-center gap-3 group shrink-0"
          aria-label="Inicio — Dra. Gimena Gimenez Luna"
        >
          <LogoMark className="w-12 h-7 shrink-0" animated />
          <div className="flex flex-col leading-none">
            <span className="font-serif font-semibold text-lg sm:text-xl text-ink tracking-tight">
              {CLINIC_INFO.doctorName}
            </span>
            <span className="text-[11px] text-muted mt-0.5 hidden sm:block">
              {CLINIC_INFO.specialty}
            </span>
          </div>
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-muted"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-ink transition-colors duration-200 py-1"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <motion.a
            href={buildWhatsappUrl('Hola Dra. Gimenez Luna, quiero solicitar un turno.')}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 360, damping: 24 }}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-ink text-ivory text-xs sm:text-sm font-medium hover:bg-rose-deep transition-colors duration-200"
          >
            <Calendar className="w-4 h-4" />
            <span>Solicitar turno</span>
          </motion.a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-ink/12 bg-surface text-ink hover:border-rose-deep/40 transition-colors"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-hidden bg-ivory border-b border-ink/10"
          >
            <nav
              aria-label="Navegación móvil"
              className="max-w-6xl mx-auto px-5 py-5 flex flex-col gap-1"
            >
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.035, duration: 0.22 }}
                  className="py-3 px-3 rounded-xl text-base font-medium text-ink hover:bg-blush/80 transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
              <a
                href={buildWhatsappUrl('Hola Dra. Gimenez Luna, quiero solicitar un turno.')}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="mt-3 inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full bg-rose-deep text-white text-sm font-semibold"
              >
                <Calendar className="w-4 h-4" />
                <span>Turnos por WhatsApp</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

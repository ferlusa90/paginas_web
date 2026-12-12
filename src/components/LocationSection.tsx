import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  Building2,
  MapPin,
  Phone,
  MessageCircle,
  Instagram,
  ExternalLink,
} from 'lucide-react';
import { CLINIC_INFO, buildWhatsappUrl } from '../data/clinicData';

export function LocationSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    restDelta: 0.001,
  });
  const infoY = useTransform(smoothScroll, [0, 1], [14, -8]);

  return (
    <section
      id="ubicacion"
      ref={sectionRef}
      className="relative py-16 md:py-24 px-5 sm:px-8 bg-ivory border-t border-ink/8"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        <motion.div
          style={prefersReducedMotion ? undefined : { y: infoY }}
          className="lg:col-span-5 flex flex-col justify-between gap-6"
        >
          <div>
            <p className="text-sm font-medium text-rose-deep mb-2">
              Consultorio en Santiago del Estero
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold text-ink leading-[1.1] mb-6">
              Visítanos
            </h2>

            <div className="p-5 sm:p-6 rounded-2xl bg-clinical text-white mb-6 shadow-[0_18px_40px_-24px_rgba(43,67,89,0.55)]">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-white/12 flex items-center justify-center shrink-0">
                  <Building2 className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-xs font-medium text-white/75 mb-1">
                    Respaldo institucional
                  </p>
                  <p className="font-serif text-2xl font-semibold text-white leading-tight">
                    {CLINIC_INFO.institutionName}
                  </p>
                  <p className="text-sm text-white/85 mt-0.5">
                    {CLINIC_INFO.institutionSubtitle}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <a
                href={CLINIC_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-surface border border-ink/10 hover:border-rose-deep/45 transition-colors group"
              >
                <span className="w-10 h-10 rounded-xl bg-blush text-rose-deep flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink group-hover:text-rose-deep transition-colors">
                    Dirección del consultorio
                  </p>
                  <p className="text-sm text-muted">{CLINIC_INFO.address}</p>
                </div>
              </a>

              <a
                href={CLINIC_INFO.phoneHref}
                className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-surface border border-ink/10 hover:border-rose-deep/45 transition-colors group"
              >
                <span className="w-10 h-10 rounded-xl bg-blush text-rose-deep flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink group-hover:text-rose-deep transition-colors">
                    Teléfono fijo
                  </p>
                  <p className="text-sm text-muted tabular-nums">
                    {CLINIC_INFO.phoneDisplay}
                  </p>
                </div>
              </a>

              <div className="grid grid-cols-1 gap-3">
                <a
                  href={buildWhatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-surface border border-ink/10 hover:border-rose-deep/45 transition-colors group"
                >
                  <span className="w-10 h-10 rounded-xl bg-blush text-rose-deep flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-ink group-hover:text-rose-deep transition-colors">
                      WhatsApp directo
                    </p>
                    <p className="text-sm text-muted">
                      Escribir para turnos o consultas ({CLINIC_INFO.whatsappDisplay})
                    </p>
                  </div>
                </a>

                <a
                  href={CLINIC_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-surface border border-ink/10 hover:border-rose-deep/45 transition-colors group"
                >
                  <span className="w-10 h-10 rounded-xl bg-blush text-rose-deep flex items-center justify-center shrink-0">
                    <Instagram className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-ink group-hover:text-rose-deep transition-colors">
                      Instagram profesional
                    </p>
                    <p className="text-sm text-muted break-all sm:break-normal">
                      {CLINIC_INFO.instagramHandle}
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="lg:col-span-7 flex flex-col">
          <div className="relative flex-1 min-h-[360px] sm:min-h-[420px] rounded-3xl overflow-hidden bg-surface border border-ink/10 shadow-[0_24px_55px_-28px_rgba(30,27,28,0.18)]">
            <iframe
              title="Ubicación del consultorio — Dres. Palavecino Grupo Oftalmológico"
              src={CLINIC_INFO.mapsEmbedUrl}
              className="w-full h-full min-h-[360px] sm:min-h-[420px] border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

            <motion.a
              href={CLINIC_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              className="absolute bottom-4 left-4 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-surface/95 backdrop-blur-sm border border-ink/12 text-ink text-xs sm:text-sm font-semibold shadow-lg hover:bg-ink hover:text-white transition-colors"
            >
              <MapPin className="w-4 h-4 text-rose-deep" />
              <span>Abrir en Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-75" />
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}

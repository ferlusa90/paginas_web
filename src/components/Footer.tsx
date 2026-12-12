import { CLINIC_INFO, buildWhatsappUrl } from '../data/clinicData';
import { LogoMark } from './LogoMark';

export function Footer() {
  return (
    <footer className="bg-surface border-t border-ink/10 py-12 px-5 sm:px-8 pb-24 sm:pb-16">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8 md:pr-40">
        <div className="flex items-center gap-3.5">
          <LogoMark className="w-12 h-7 shrink-0" />
          <div>
            <p className="font-serif text-lg font-semibold text-ink">
              {CLINIC_INFO.doctorName}
            </p>
            <p className="text-xs text-muted">
              {CLINIC_INFO.institutionName}, {CLINIC_INFO.institutionSubtitle}
            </p>
          </div>
        </div>

        <nav
          aria-label="Enlaces del pie de página"
          className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted"
        >
          <a href="#doctora" className="hover:text-ink transition-colors">
            La Doctora
          </a>
          <a href="#tratamientos" className="hover:text-ink transition-colors">
            Tratamientos
          </a>
          <a href="#pre-diagnostico" className="hover:text-ink transition-colors">
            Pre-Diagnóstico
          </a>
          <a href="#preguntas" className="hover:text-ink transition-colors">
            Preguntas
          </a>
          <a
            href={buildWhatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-rose-deep transition-colors font-medium"
          >
            WhatsApp
          </a>
          <a
            href={CLINIC_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-rose-deep transition-colors font-medium"
          >
            Instagram
          </a>
        </nav>
      </div>

      <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-ink/8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-muted md:pr-44">
        <p>© 2026 {CLINIC_INFO.doctorName}. Todos los derechos reservados.</p>
        <p>{CLINIC_INFO.address}</p>
      </div>
    </footer>
  );
}

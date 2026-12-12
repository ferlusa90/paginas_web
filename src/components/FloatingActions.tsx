import { motion } from 'motion/react';
import { Instagram } from 'lucide-react';
import { CLINIC_INFO, buildWhatsappUrl } from '../data/clinicData';

export function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      <motion.a
        href={CLINIC_INFO.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Seguir en Instagram a la Dra. Gimena Gimenez Luna"
        initial={{ opacity: 0, scale: 0.85, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{
          type: 'spring',
          stiffness: 260,
          damping: 22,
          delay: 0.45,
        }}
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.95 }}
        className="w-11 h-11 rounded-full bg-surface border border-ink/12 text-ink shadow-md flex items-center justify-center hover:border-rose-deep hover:text-rose-deep transition-colors"
      >
        <Instagram className="w-5 h-5" />
      </motion.a>

      <motion.a
        href={buildWhatsappUrl('Hola Dra. Gimenez Luna, tengo una consulta.')}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enviar consulta por WhatsApp"
        initial={{ opacity: 0, scale: 0.85, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{
          type: 'spring',
          stiffness: 260,
          damping: 22,
          delay: 0.35,
        }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        className="inline-flex items-center gap-2.5 h-13 px-4 sm:px-5 rounded-full bg-[#25D366] text-white shadow-[0_14px_32px_-10px_rgba(37,211,102,0.7)] font-semibold text-sm"
      >
        <svg
          className="w-6 h-6 shrink-0"
          fill="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.391c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969s-4.453-9.984-9.969-9.984zm5.813 14.125c-.25.703-1.422 1.344-1.969 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.016-1.297-4.984-4.328-5.141-4.531-.156-.203-1.234-1.641-1.234-3.125s.781-2.219 1.063-2.531c.281-.313.609-.391.813-.391.203 0 .406 0 .578.016.188.016.438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.313.391-.453.516-.156.141-.313.297-.141.594.172.297.781 1.281 1.672 2.078 1.156 1.031 2.125 1.344 2.422 1.5.297.156.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.688-.141.281.109 1.781.844 2.078.984.297.156.5.219.578.344.078.125.078.734-.172 1.438z" />
        </svg>
        <span className="hidden sm:inline">WhatsApp</span>
      </motion.a>
    </div>
  );
}

import { useState, useEffect, useRef, type ChangeEvent, type FormEvent } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  Upload,
  CheckCircle2,
  X,
  Lock,
  MessageCircle,
  AlertCircle,
} from 'lucide-react';
import { TREATMENTS, buildWhatsappUrl } from '../data/clinicData';

interface PreDiagnosticoFormProps {
  selectedTreatment: string;
  onSelectTreatment: (treatment: string) => void;
}

const TREATMENT_OPTIONS = [
  ...TREATMENTS.map((t) => t.title),
  'Evaluación general',
];

const MAX_FILE_BYTES = 10 * 1024 * 1024;

function formatFileSize(bytes: number): string {
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function PreDiagnosticoForm({
  selectedTreatment,
  onSelectTreatment,
}: PreDiagnosticoFormProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [submitState, setSubmitState] = useState<
    'idle' | 'submitting' | 'success' | 'local-preview' | 'error'
  >('idle');
  const fileInputRef = useRef<HTMLInputElement>(null);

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

  useEffect(() => {
    if (!file) {
      setPreviewUrl(null);
      return;
    }
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const picked = e.target.files?.[0];
    setFileError(null);
    if (!picked) return;

    if (!picked.type.startsWith('image/')) {
      setFileError('El archivo debe ser una imagen (JPG, PNG o WEBP).');
      e.target.value = '';
      return;
    }

    if (picked.size > MAX_FILE_BYTES) {
      setFileError('La fotografía supera los 10 MB permitidos. Elige una más liviana.');
      e.target.value = '';
      return;
    }

    setFile(picked);
  };

  const clearFile = () => {
    setFile(null);
    setFileError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!file) {
      setFileError('Adjunta una fotografía del rostro para completar el pre-diagnóstico.');
      return;
    }

    setFileError(null);
    setSubmitState('submitting');

    const formData = new FormData(e.currentTarget);
    formData.set('form-name', 'pre-diagnostico');
    formData.set('tratamiento', selectedTreatment);

    const isLocalHost =
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1';

    try {
      const response = await fetch('/', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        setSubmitState('success');
        return;
      }

      if (isLocalHost) {
        setSubmitState('local-preview');
        return;
      }

      setSubmitState('error');
    } catch {
      if (isLocalHost) {
        setSubmitState('local-preview');
      } else {
        setSubmitState('error');
      }
    }
  };

  const resetForm = () => {
    setNombre('');
    setTelefono('');
    setMensaje('');
    clearFile();
    setSubmitState('idle');
  };

  const whatsappDirectUrl = buildWhatsappUrl(
    `Hola Dra. Gimenez Luna, soy ${nombre || 'paciente'} y quiero realizar un pre-diagnóstico sobre ${selectedTreatment}.${
      mensaje ? ` Consulta: ${mensaje}` : ''
    }`
  );

  return (
    <section
      id="pre-diagnostico"
      ref={sectionRef}
      className="relative py-16 md:py-24 px-5 sm:px-8 bg-ivory"
    >
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <motion.div
          style={prefersReducedMotion ? undefined : { y: infoY }}
          className="lg:col-span-5"
        >
          <p className="text-sm font-medium text-rose-deep mb-2">
            Orientación previa
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold text-ink leading-[1.1] mb-4">
            Pre-Diagnóstico Online
          </h2>
          <p className="text-base text-muted leading-relaxed mb-6">
            Envíanos una fotografía frontal con buena luz natural y selecciona
            el tratamiento de tu interés para recibir una primera valoración
            médica personalizada.
          </p>

          <div className="p-5 rounded-2xl bg-blush/65 border border-rose/25 space-y-3">
            <div className="flex items-start gap-3">
              <Lock className="w-4 h-4 text-rose-deep shrink-0 mt-1" />
              <p className="text-sm text-ink leading-relaxed">
                Tus datos y fotografías se manejan bajo secreto médico y se
                utilizan únicamente para evaluar tu consulta clínica.
              </p>
            </div>
            <p className="text-xs text-muted pl-7">
              Recomendación: rostro despejado, sin filtros y en un ambiente bien
              iluminado.
            </p>
          </div>
        </motion.div>

        <div className="lg:col-span-7">
          <div className="rounded-3xl bg-surface border border-ink/10 p-6 sm:p-8 shadow-[0_24px_55px_-28px_rgba(30,27,28,0.16)]">
            <AnimatePresence mode="wait">
              {submitState === 'success' || submitState === 'local-preview' ? (
                <motion.div
                  key="submitted"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="py-6 text-center space-y-5"
                >
                  <div className="w-14 h-14 rounded-full bg-blush text-rose-deep mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <div className="space-y-2 max-w-md mx-auto">
                    <h3 className="text-2xl sm:text-3xl font-semibold text-ink">
                      {submitState === 'success'
                        ? 'Consulta recibida'
                        : 'Formulario validado en vista previa'}
                    </h3>
                    <p className="text-sm sm:text-base text-muted leading-relaxed">
                      {submitState === 'success'
                        ? `Gracias, ${nombre}. Registramos tu pre-diagnóstico para ${selectedTreatment} y te contactaremos por WhatsApp.`
                        : `En producción (Netlify) el envío se registra automáticamente. Si deseas enviar tu consulta de ${selectedTreatment} ahora mismo, puedes continuar directo por WhatsApp.`}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                    <a
                      href={whatsappDirectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-rose-deep text-white text-sm font-semibold hover:bg-ink transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Enviar mensaje por WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="w-full sm:w-auto px-5 py-3 rounded-full border border-ink/15 text-sm font-medium text-ink hover:bg-blush/50 transition-colors"
                    >
                      Enviar otra consulta
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  name="pre-diagnostico"
                  method="POST"
                  data-netlify="true"
                  data-netlify-honeypot="bot-field"
                  encType="multipart/form-data"
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <input type="hidden" name="form-name" value="pre-diagnostico" />
                  <p className="hidden">
                    <label>
                      No completar: <input name="bot-field" />
                    </label>
                  </p>

                  <div>
                    <span className="block text-sm font-semibold text-ink mb-2.5">
                      Tratamiento de interés
                    </span>
                    <input
                      type="hidden"
                      name="tratamiento"
                      value={selectedTreatment}
                    />
                    <div className="flex flex-wrap gap-2">
                      {TREATMENT_OPTIONS.map((option) => {
                        const active = selectedTreatment === option;
                        return (
                          <motion.button
                            key={option}
                            type="button"
                            onClick={() => onSelectTreatment(option)}
                            whileTap={{ scale: 0.97 }}
                            className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium border transition-colors ${
                              active
                                ? 'bg-ink text-white border-ink'
                                : 'bg-ivory text-muted border-ink/12 hover:text-ink hover:border-ink/25'
                            }`}
                          >
                            {option}
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="pd-nombre"
                        className="block text-sm font-medium text-ink mb-1.5"
                      >
                        Nombre y apellido
                      </label>
                      <input
                        id="pd-nombre"
                        type="text"
                        name="nombre"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                        placeholder="Ej. María Gómez"
                        required
                        className="w-full px-4 py-3 rounded-xl bg-ivory border border-ink/14 text-ink text-sm placeholder:text-muted/65 focus:border-rose-deep focus:bg-white outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="pd-telefono"
                        className="block text-sm font-medium text-ink mb-1.5"
                      >
                        WhatsApp de contacto
                      </label>
                      <input
                        id="pd-telefono"
                        type="tel"
                        name="telefono"
                        value={telefono}
                        onChange={(e) => setTelefono(e.target.value)}
                        placeholder="Ej. +54 9 385 ..."
                        required
                        className="w-full px-4 py-3 rounded-xl bg-ivory border border-ink/14 text-ink text-sm placeholder:text-muted/65 focus:border-rose-deep focus:bg-white outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="pd-mensaje"
                      className="block text-sm font-medium text-ink mb-1.5"
                    >
                      Motivo de consulta (opcional)
                    </label>
                    <textarea
                      id="pd-mensaje"
                      name="mensaje"
                      rows={2}
                      value={mensaje}
                      onChange={(e) => setMensaje(e.target.value)}
                      placeholder="Cuéntanos brevemente qué te gustaría mejorar o consultar"
                      className="w-full px-4 py-3 rounded-xl bg-ivory border border-ink/14 text-ink text-sm placeholder:text-muted/65 focus:border-rose-deep focus:bg-white outline-none transition-colors resize-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="pd-foto"
                      className="block text-sm font-medium text-ink mb-1.5"
                    >
                      Fotografía del rostro (Selfie)
                    </label>

                    <div className="relative rounded-2xl border-2 border-dashed border-ink/18 bg-ivory/70 hover:bg-blush/35 hover:border-rose-deep/50 transition-colors">
                      <input
                        ref={fileInputRef}
                        id="pd-foto"
                        type="file"
                        name="foto"
                        accept="image/*"
                        onChange={handleFileChange}
                        className={
                          file
                            ? 'sr-only'
                            : 'absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10'
                        }
                      />

                      {previewUrl && file ? (
                        <div className="p-4 flex items-center justify-between gap-4">
                          <div className="flex items-center gap-3.5 min-w-0">
                            <img
                              src={previewUrl}
                              alt="Vista previa de fotografía cargada"
                              className="w-16 h-16 rounded-xl object-cover border border-ink/10 shrink-0"
                            />
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-ink truncate">
                                {file.name}
                              </p>
                              <p className="text-xs text-muted tabular-nums mt-0.5">
                                {formatFileSize(file.size)}, lista para enviar
                              </p>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={clearFile}
                            aria-label="Quitar fotografía"
                            className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-surface border border-ink/12 text-xs font-medium text-ink hover:border-rose-deep hover:text-rose-deep transition-colors"
                          >
                            <X className="w-3.5 h-3.5" />
                            <span>Quitar</span>
                          </button>
                        </div>
                      ) : (
                        <div className="py-7 px-4 text-center">
                          <div className="w-10 h-10 rounded-full bg-blush text-rose-deep mx-auto flex items-center justify-center mb-2.5">
                            <Upload className="w-5 h-5" />
                          </div>
                          <p className="text-sm font-medium text-ink">
                            Selecciona o arrastra una fotografía
                          </p>
                          <p className="text-xs text-muted mt-1">
                            Formatos JPG, PNG o WEBP hasta 10 MB
                          </p>
                        </div>
                      )}
                    </div>

                    {fileError && (
                      <p
                        role="alert"
                        className="mt-2 flex items-center gap-1.5 text-xs font-medium text-rose-deep"
                      >
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{fileError}</span>
                      </p>
                    )}
                  </div>

                  {submitState === 'error' && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-xl bg-blush border border-rose-deep/30 text-xs sm:text-sm text-ink flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <span>
                        No pudimos completar el envío en este momento. Puedes
                        escribirnos directo por WhatsApp.
                      </span>
                      <a
                        href={whatsappDirectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-rose-deep underline shrink-0"
                      >
                        Abrir WhatsApp
                      </a>
                    </div>
                  )}

                  <motion.button
                    type="submit"
                    disabled={submitState === 'submitting'}
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.99 }}
                    transition={{ type: 'spring', stiffness: 340, damping: 26 }}
                    className="w-full py-3.5 px-6 rounded-full bg-rose-deep text-white font-semibold text-sm sm:text-base shadow-[0_14px_28px_-14px_rgba(181,88,120,0.65)] hover:bg-ink disabled:opacity-60 transition-colors duration-200"
                  >
                    {submitState === 'submitting'
                      ? 'Enviando consulta...'
                      : 'Enviar consulta para evaluación'}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

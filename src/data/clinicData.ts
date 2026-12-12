export interface Treatment {
  id: string;
  category: string;
  title: string;
  shortTitle: string;
  description: string;
  image: string;
  imageAlt: string;
  imageMode: 'editorial' | 'before-after';
  highlights: [string, string, string];
  whatsappText: string;
}

export interface Pillar {
  title: string;
  description: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const CLINIC_INFO = {
  doctorName: 'Dra. Gimena Gimenez Luna',
  specialty: 'Oftalmología y Estética',
  doctorPortraitHd: '/images/dra-gimenez-principal.png',
  institutionName: 'Dres. Palavecino',
  institutionSubtitle: 'Grupo Oftalmológico',
  address: '25 de Mayo 71, Santiago del Estero',
  phoneDisplay: '6005050',
  phoneHref: 'tel:03856005050',
  whatsappNumber: '5493856265169',
  whatsappDisplay: '+54 9 385 626-5169',
  whatsappBaseUrl:
    'https://wa.me/5493856265169?text=Hola%20Dra.%20Gimenez%20Luna,%20tengo%20una%20consulta.',
  instagramHandle: '@dra.gimenagimenezluna',
  instagramUrl: 'https://instagram.com/dra.gimenagimenezluna',
  mapsUrl: 'https://www.google.com/maps/dir//25+de+Mayo+71,+Santiago+del+Estero',
  mapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3529.7667958616235!2d-64.2591866!3d-27.7860758!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x943b5210ac1e99ef%3A0x8d7561a10c394d99!2sDres.%20Palavecino%20Grupo%20Oftalmol%C3%B3gico!5e0!3m2!1ses-419!2sar!4v1700000000000!5m2!1ses-419!2sar',
};

export function buildWhatsappUrl(customMessage?: string): string {
  const text =
    customMessage ?? 'Hola Dra. Gimenez Luna, quisiera consultar por un turno.';
  return `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export const TREATMENTS: Treatment[] = [
  {
    id: 'toxina-botulinica',
    category: 'Rejuvenecimiento',
    title: 'Toxina Botulínica',
    shortTitle: 'Toxina Botulínica',
    description:
      'Suaviza líneas de expresión en frente, entrecejo y patas de gallo. Un rostro más descansado y luminoso en sesiones breves, preservando tu gestualidad natural.',
    image: '/images/botox.jpg',
    imageAlt: 'Aplicación médica de toxina botulínica en rostro',
    imageMode: 'editorial',
    highlights: ['Aplicación en 15 min', 'Sin reposo posterior', 'Expresión natural'],
    whatsappText:
      'Hola Dra. Gimenez Luna, me gustaría consultar por Toxina Botulínica.',
  },
  {
    id: 'rinomodelacion',
    category: 'Sin Cirugía',
    title: 'Rinomodelación',
    shortTitle: 'Rinomodelación',
    description:
      'Perfilado nasal con ácido hialurónico de alta precisión. Atenúa la giba dorsal y proyecta sutilmente la punta nasal de manera inmediata y sin pasar por quirófano.',
    image: '/images/rinomodelacion.jpg',
    imageAlt: 'Comparativa de perfilado nasal con rinomodelación sin cirugía',
    imageMode: 'before-after',
    highlights: ['Ácido Hialurónico', 'Sin cirugía', 'Perfilado inmediato'],
    whatsappText:
      'Hola Dra. Gimenez Luna, quisiera consultar por Rinomodelación.',
  },
  {
    id: 'relleno-labios',
    category: 'Armonización',
    title: 'Relleno de Labios',
    shortTitle: 'Labios',
    description:
      'Volumen sutil, hidratación profunda y definición del contorno labial. Buscamos una proporción equilibrada acorde a las facciones propias de cada rostro.',
    image: '/images/labios.jpg',
    imageAlt: 'Comparativa de armonización e hidratación labial',
    imageMode: 'before-after',
    highlights: ['Hidratación profunda', 'Volumen sutil', 'Proporción armónica'],
    whatsappText:
      'Hola Dra. Gimenez Luna, me interesa consultar por Relleno de Labios.',
  },
  {
    id: 'blefaroplastia',
    category: 'Cirugía Especializada',
    title: 'Blefaroplastia',
    shortTitle: 'Blefaroplastia',
    description:
      'Cirugía de párpados superior e inferior orientada al área periocular. Corrige bolsas palpebrales y exceso de piel para devolver frescura y amplitud a la mirada.',
    image: '/images/blefaroplastiainferior.jpeg',
    imageAlt: 'Comparativa antes y después de blefaroplastia inferior',
    imageMode: 'before-after',
    highlights: [
      'Párpado superior e inferior',
      'Corrección de bolsas',
      'Mirada despejada',
    ],
    whatsappText:
      'Hola Dra. Gimenez Luna, quisiera solicitar información sobre Blefaroplastia.',
  },
  {
    id: 'oftalmologia-clinica',
    category: 'Salud Visual',
    title: 'Oftalmología Clínica',
    shortTitle: 'Oftalmología',
    description:
      'Evaluación integral de la visión, control de presión ocular y examen de fondo de ojos con equipamiento clínico para cuidar tu salud visual en cada etapa.',
    image: '/images/control.jpg',
    imageAlt: 'Control oftalmológico integral de agudeza visual',
    imageMode: 'editorial',
    highlights: [
      'Control de presión ocular',
      'Fondo de ojos',
      'Chequeo visual integral',
    ],
    whatsappText:
      'Hola Dra. Gimenez Luna, quiero pedir turno para Oftalmología Clínica.',
  },
];

export const DOCTOR_PILLARS: Pillar[] = [
  {
    title: 'Anatomía periocular y mirada',
    description:
      'La formación oftalmológica permite abordar el contorno de los ojos con rigor anatómico, cuidando la función palpebral y la superficie ocular en cada indicación.',
  },
  {
    title: 'Naturalidad sin excesos',
    description:
      'Cada procedimiento se dosifica según la estructura facial del paciente para suavizar signos de cansancio sin alterar los rasgos propios.',
  },
  {
    title: 'Entorno médico especializado',
    description:
      'Atención en consultorio dentro de Dres. Palavecino Grupo Oftalmológico, en pleno centro de Santiago del Estero.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Pre-diagnóstico o consulta',
    description:
      'Puedes enviarnos una fotografía desde el formulario online o coordinar una entrevista directa por WhatsApp según tu motivo de consulta.',
  },
  {
    step: '02',
    title: 'Evaluación médica personalizada',
    description:
      'En consultorio analizamos la calidad de piel, simetría, salud visual y expectativas reales para definir si conviene un abordaje clínico o estético.',
  },
  {
    step: '03',
    title: 'Plan y seguimiento cercano',
    description:
      'Realizamos el tratamiento en el entorno adecuado y acompañamos tu evolución posterior con pautas claras de cuidado.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'pre-diagnostico',
    question: '¿Cómo funciona el pre-diagnóstico online con fotografía?',
    answer:
      'Envías tus datos junto con una foto nítida y con luz natural del rostro. La Dra. Gimenez Luna revisa tu consulta de manera confidencial para orientarte sobre las opciones posibles antes de tu visita presencial en Santiago del Estero.',
  },
  {
    id: 'naturalidad',
    question: '¿Los tratamientos de estética facial dejan un aspecto artificial?',
    answer:
      'El criterio médico prioriza resultados armónicos y sutiles. Tanto en toxina botulínica como en ácido hialurónico se trabaja respetando la dinámica natural del rostro y la expresión de la mirada.',
  },
  {
    id: 'blefaroplastia-vs-toxina',
    question: '¿Cuándo se indica blefaroplastia y cuándo toxina botulínica?',
    answer:
      'La toxina botulínica relaja arrugas dinámicas como frente y patas de gallo sin cirugía, mientras que la blefaroplastia corrige exceso de piel o bolsas en párpados. En la evaluación clínica se define la alternativa indicada para cada caso.',
  },
  {
    id: 'oftalmologia-turnos',
    question: '¿Puedo realizar únicamente control oftalmológico clínico?',
    answer:
      'Sí. Además de estética oculofacial, se realizan controles completos de agudeza visual, medición de presión ocular y fondo de ojos en Dres. Palavecino Grupo Oftalmológico.',
  },
  {
    id: 'turnos-contacto',
    question: '¿Dónde queda el consultorio y cómo solicito turno?',
    answer:
      'El consultorio se encuentra en 25 de Mayo 71, Santiago del Estero. Puedes solicitar turno escribiendo directamente por WhatsApp o llamando al teléfono fijo 6005050.',
  },
];

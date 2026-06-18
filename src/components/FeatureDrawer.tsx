import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, Award, ShoppingBag, ShieldCheck, HeartPulse, Check, MessageSquare } from 'lucide-react';

interface FeatureDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  featureId: 'expert' | 'product' | 'treatment' | 'result' | null;
  onOpenBooking: (serviceName?: string) => void;
}

export default function FeatureDrawer({ isOpen, onClose, featureId, onOpenBooking }: FeatureDrawerProps) {
  if (!featureId) return null;

  const content = {
    expert: {
      title: 'EXPERTOS DE CLASE MUNDIAL',
      subtitle: 'La maestría de la alta cosmética en manos seleccionadas',
      badgeIcon: Award,
      desc: 'Nuestro equipo está formado por especialistas internacionales certificados, apasionados por el rejuvenecimiento, el cuidado dermatológico y el diseño de la imagen personal.',
      items: [
        {
          name: 'Dra. Alicia Valenzuela',
          role: 'Especialista en Cosmiatría y Dermatología Estética',
          bio: 'Con más de 12 años de trayectoria en clínicas estéticas europeas, es experta en rejuvenecimiento no invasivo y terapias biológicas celulares.',
          rating: '⭐⭐⭐⭐⭐'
        },
        {
          name: 'Jean-Marc Dupont',
          role: 'Master Hair Therapist & Color Designer',
          bio: 'Graduado en París, se enfoca en la reestructuración profunda de la fibra capilar de alta gama y tratamientos de retexturización de células madre.',
          rating: '⭐⭐⭐⭐⭐'
        },
        {
          name: 'Helena Moreno',
          role: 'Terapeuta Holística y Especialista Masajista',
          bio: 'Maestra de medicina tradicional asiática y rituales corporales, experta en equilibrio linfático y masajes sensoriales con aceites premium de oro de 24k.',
          rating: '⭐⭐⭐⭐⭐'
        }
      ]
    },
    product: {
      title: 'ALTA COSMÉTICA E INGREDIENTES EXCLUSIVOS',
      subtitle: 'Nuestros elíxires infundidos con partículas de oro, trufa blanca y seda pura',
      badgeIcon: ShoppingBag,
      desc: 'No usamos productos convencionales. Diseñamos nuestras fórmulas aliándonos con laboratorios premium suizos y franceses para ofrecerte concentraciones puras de fitonutrientes y colágeno premium.',
      items: [
        {
          name: 'Sérum Renovador Oro 24K',
          role: 'Línea Skincare Sublime - Reafirmante Intenso',
          bio: 'Micropartículas de oro suspendidas en ácido hialurónico triple peso que estimulan la circulación y el colágeno, dejando la piel radiante y tersa al instante.',
          rating: 'Suizo Premium'
        },
        {
          name: 'Elíxir Capilar Célula Madre de Argán',
          role: 'Línea Hair Therapy de Lujo - Nutrición Divina',
          bio: 'Tratamiento botánico que reconstruye enlaces queratínicos rotos por calor, aportando una elasticidad extraordinaria y un brillo espejo tridimensional.',
          rating: 'Orgánico Orgullosamente'
        },
        {
          name: 'Crema Restauradora de Trufa Blanca',
          role: 'Tratamiento Celular Regenerador Nocturno',
          bio: 'Fórmula ultra-rica que aprovecha el poder antioxidante de la trufa blanca italiana para rellenar arrugas de expresión y homogeneizar el tono cutáneo.',
          rating: 'Cruelty Free'
        }
      ]
    },
    treatment: {
      title: 'DIAGNÓSTICOS & TRATAMIENTOS PERSONALIZADOS',
      subtitle: 'Diseñado a tu medida para resultados de belleza incomparables',
      badgeIcon: HeartPulse,
      desc: 'No creemos en soluciones genéricas. Antes de iniciar cualquier tratamiento, realizamos un análisis computarizado tridimensional de tu dermis o de la estructura capilar para calibrar el tratamiento exacto que requieres.',
      items: [
        {
          name: 'Ritual Facial Anti-edad Gold Glow',
          role: 'Duración: 60 minutos | Rejuvenecimiento Inmediato',
          bio: 'Peeling ultrasónico seguido de nutrición con sérum transdérmico de oro de 24k y máscara facial oclusiva de colágeno marino puro.',
          rating: 'S/. 90 | Recomendado'
        },
        {
          name: 'Spa Capilar Hidro-Restauración Espejo',
          role: 'Duración: 75 minutos | Brillo e Hidratación Profunda',
          bio: 'Lavado con aromaterapia, vaporización capilar nano-molecular para abrir cutículas, mascarilla de keratina francesa ácida y masaje craneal descontracturante.',
          rating: 'S/. 110 | Cliente Favorito'
        },
        {
          name: 'Masaje de Piedras Volcánicas y Aceite Caliente',
          role: 'Duración: 90 minutos | Relax Sensorio-Emocional',
          bio: 'Masaje profundo con piedras de basalto calientes y aceites esenciales de lavanda y oro que desinflaman el sistema muscular y alivian el estrés profundo.',
          rating: 'S/. 125 | Lujo Supremo'
        }
      ]
    },
    result: {
      title: 'RESULTADOS QUE COMPARTEN TU LUZ',
      subtitle: 'Experiencias de transformación contadas por nuestras clientas',
      badgeIcon: MessageSquare,
      desc: 'La verdadera medida de nuestro arte se refleja en el brillo en los ojos de quienes nos eligen. Descubre lo que dicen nuestras clientas frecuentes sobre sus tratamientos del mes.',
      items: [
        {
          name: 'Claudia Mendoza',
          role: 'Tratamiento: Gold Glow Facial (Hace 1 semana)',
          bio: '"Llegué con la piel cansada y apagada por el estrés laboral. El tratamiento con microesferas de oro de verdad borró el cansancio, mi rostro luce jugoso, hidratado y radiante. ¡Un 10/10!"',
          rating: '⭐⭐⭐⭐⭐'
        },
        {
          name: 'Martina Rojas',
          role: 'Tratamiento: Spa Capilar Espejo (Hace 3 días)',
          bio: '"Mi pelo estaba súper poroso después del verano y decoloraciones. Jean-Marc hizo una magia absoluta; se siente ultra sedoso, con caída pesada natural y brilla increíble."',
          rating: '⭐⭐⭐⭐⭐'
        },
        {
          name: 'Beatriz Casado',
          role: 'Tratamiento: Ritual Corporal de Piedras Calientes (Hace 1 mes)',
          bio: '"Es un portal directo a la desconexión total. El lugar huele delicioso, las sábanas de seda son suaves, y el masaje con piedras calientes me quitó una contractura crónica de la espalda."',
          rating: '⭐⭐⭐⭐⭐'
        }
      ]
    }
  };

  const info = content[featureId];
  const BadgeIcon = info.badgeIcon;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black"
          />

          {/* Drawer Container */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative h-full w-full max-w-lg border-l border-gold-400/20 bg-[#0A0806]/98 p-6 shadow-2xl overflow-y-auto z-10"
          >
            {/* Elegant luxury framing */}
            <div className="absolute top-0 right-0 h-16 w-16 border-t border-r border-gold-500/20 pointer-events-none" />
            <div className="absolute bottom-0 left-0 h-16 w-16 border-b border-l border-gold-500/20 pointer-events-none" />

            {/* Header */}
            <div className="flex justify-between items-start border-b border-gold-500/10 pb-5 mb-5 mt-4">
              <div className="flex gap-3">
                <div className="h-10 w-10 border border-gold-400/30 bg-gold-400/5 rounded-full flex items-center justify-center shrink-0">
                  <BadgeIcon className="h-5 w-5 text-gold-400" />
                </div>
                <div>
                  <h3 className="font-serif text-lg text-gold-200 tracking-wider font-semibold">
                    {info.title}
                  </h3>
                  <p className="font-sans text-[10px] text-gold-300/50 uppercase tracking-widest mt-1">
                    {info.subtitle}
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="text-gold-300/50 hover:text-gold-300 transition-colors bg-white/5 p-1 rounded-full cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Introductory sentence */}
            <p className="font-sans text-xs text-gold-100/75 leading-relaxed italic border-l-2 border-gold-500/40 pl-3 mb-6">
              "{info.desc}"
            </p>

            {/* List Items */}
            <div className="space-y-4">
              {info.items.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative overflow-hidden rounded-xl border border-gold-500/10 bg-[#120F0C] p-4 transition-all duration-300 hover:border-gold-400/20 hover:scale-[1.01]"
                >
                  <div className="absolute top-0 right-0 h-8 w-8 bg-gradient-to-bl from-gold-500/5 to-transparent rounded-tr-xl pointer-events-none" />
                  
                  <div className="flex justify-between items-start gap-4 mb-2">
                    <div>
                      <h4 className="font-serif text-sm text-gold-100 group-hover:text-gold-300 transition-colors font-semibold">
                        {item.name}
                      </h4>
                      <p className="font-sans text-[10px] text-gold-400 font-medium mt-0.5">
                        {item.role}
                      </p>
                    </div>
                    <span className="font-mono text-[9px] uppercase tracking-widest text-gold-300 bg-gold-500/10 px-2 py-0.5 rounded border border-gold-500/20 shrink-0">
                      {item.rating}
                    </span>
                  </div>

                  <p className="font-sans text-[11px] text-gold-300/60 leading-relaxed font-light mt-1">
                    {item.bio}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Action Call at footer of scroll */}
            <div className="mt-8 border-t border-gold-500/10 pt-5 text-center pb-4">
              <div className="inline-flex justify-center mb-3">
                <Sparkles className="h-4 w-4 text-gold-400 animate-pulse" />
              </div>
              <p className="text-[11px] text-gold-300/50 uppercase tracking-widest mb-3 leading-tight">
                Anímate a vivir esta experiencia única hoy mismo
              </p>
              <button
                onClick={() => {
                  onClose();
                  // Open booking form
                  const serviceSuggestion = featureId === 'treatment' ? 'Tratamiento Facial Rejuvenecedor' : undefined;
                  onOpenBooking(serviceSuggestion);
                }}
                className="w-full cursor-pointer bg-gold-500/10 hover:bg-gold-500/20 text-gold-200 border border-gold-400/40 py-2.5 rounded-lg text-xs font-sans font-semibold uppercase tracking-widest transition-all duration-300"
              >
                RESERVAR MI SESIÓN AHORA
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

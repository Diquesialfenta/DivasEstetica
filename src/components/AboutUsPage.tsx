import { motion } from 'motion/react';
import { Sparkles, MapPin, Phone, Award, ShieldCheck, Clock, ChevronLeft, ArrowRight, Star, Check } from 'lucide-react';

interface AboutUsPageProps {
  onBack: () => void;
  onOpenBooking: () => void;
}

export default function AboutUsPage({ onBack, onOpenBooking }: AboutUsPageProps) {
  const highlightItems = [
    {
      title: 'Tecnología de Vanguardia',
      description: 'Líderes en Arequipa en tratamientos avanzados de rejuvenecimiento celular y remodelación estructural sin cirugía.',
      icon: Award,
    },
    {
      title: 'Ciencia Estética de Precisión',
      description: 'Nuestra combinación de exosomas estimuladores y enzimas biológicas ofrece regeneración natural directa.',
      icon: ShieldCheck,
    },
    {
      title: 'Resultados con Respaldo',
      description: 'Procedimientos ultra-personalizados con altos estándares de bioseguridad y acabado de alta gama.',
      icon: Sparkles,
    },
  ];

  const treatments = [
    { name: 'HIFU', detail: 'Tensado y rejuvenecimiento estructural SMAS mediante ultrasonido localizado profundo.', category: 'TECNOLOGÍA' },
    { name: 'Exosomas', detail: 'La última revolución en medicina regenerativa celular para reparar y renovar la piel.', category: 'CELULAR' },
    { name: 'PRP & Enzimas', detail: 'Bioestimulación autóloga con Plasma Rico en Plaquetas y enzimas recombinantes.', category: 'BIOACTIVIDAD' },
    { name: 'PINK GLOW', detail: 'Meso-cóctel vitamínico rejuvenecedor con más de 50 principios activos iluminadores.', category: 'LUMINOSIDAD' },
    { name: 'Limpieza Facial Profunda', detail: 'Purificación molecular e hidratación dérmica intensiva multietapa.', category: 'CUIDADO' },
    { name: 'Micropigmentación & Pestañas', detail: 'Diseño de mirada de alta definición y realce artístico semipermanente.', category: 'ESTILISMO' },
  ];

  // Motion variants for smooth and ultra-fast staggered card reveals!
  const listContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1,
      }
    }
  };

  const listItem = {
    hidden: { opacity: 0, y: 15 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } 
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="relative min-h-screen bg-[#050403] text-gold-100 pt-32 pb-24 overflow-x-hidden"
    >
      {/* Dynamic Background subtle ambient blurs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-gradient-to-tr from-gold-500/5 via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-gradient-to-br from-gold-400/5 via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full z-10">
        
        {/* BACK NAVIGATION BUTTON */}
        <motion.button
          whileHover={{ x: -4, color: '#f5efe6', scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          onClick={onBack}
          className="inline-flex items-center gap-2 font-sans text-xs uppercase font-bold tracking-[0.25em] text-gold-300 mb-10 cursor-pointer select-none border border-gold-500/10 px-4 py-2 rounded-full bg-black/40 hover:bg-gold-500/5 transition-all"
        >
          <ChevronLeft className="h-4 w-4 text-gold-400" />
          <span>Volver al Inicio</span>
        </motion.button>

        {/* HERO TITLE HEADER */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="text-center md:text-left mb-16 space-y-4"
        >
          <div className="flex items-center justify-center md:justify-start gap-3">
            <span className="h-[1px] w-12 bg-gradient-to-r from-transparent to-gold-400/55" />
            <span className="font-serif text-gold-300 text-xs sm:text-sm tracking-[0.45em] uppercase font-light">
              Nuestra Esencia & Ciencia
            </span>
            <span className="h-[1px] w-12 bg-gradient-to-l from-transparent to-gold-400/55" />
          </div>
          
          <h1 className="font-serif text-[2.8rem] sm:text-5xl lg:text-7xl tracking-[0.06em] font-semibold text-gold-gradient leading-none uppercase select-none">
            SOBRE NOSOTROS
          </h1>
          
          <p className="font-sans text-[11px] sm:text-xs text-gold-300/40 uppercase tracking-[0.38em] max-w-xl">
            Centro de Estética Integral de Vanguardia en la Ciudad Blanca de Arequipa
          </p>
        </motion.div>

        {/* COMPREHENSIVE STORY & GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT COLUMN: THE PREMIUM NARRATIVE */}
          <motion.div 
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="lg:col-span-7 space-y-8"
          >
            <div className="space-y-6 text-gold-100/80 font-light leading-relaxed font-sans text-sm sm:text-base">
              
              <div className="relative border-l-2 border-gold-400/30 pl-6 space-y-2 py-1">
                <span className="absolute -left-[5px] top-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-gold-400 shadow-[0_0_10px_#B88E2F]" />
                <p className="text-gold-200 font-serif text-lg sm:text-xl tracking-wide italic font-medium">
                  "Desvelamos la simetría perfecta de tu piel mediante ciencia celular y estética de lujo."
                </p>
              </div>

              <p className="pt-2">
                En {''}
                <strong className="text-gold-200 font-semibold">DIVAS Estética Integral</strong>, nacemos de la convicción de que la belleza no debería ser alterada artificialmente, sino liberada biológicamente. Nos posicionamos en Arequipa como el referente indiscutible de la estética clínica regenerativa, fusionando los últimos descubrimientos en estimulación celular con un enfoque holístico de bienestar premium.
              </p>

              <p>
                Nuestra misión es guiarte en una experiencia de redescubrimiento facial y corporal absoluta. Nos alejamos de los protocolos genéricos para diseñar tratamientos a medida basados en diagnósticos moleculares de precisión. Nos apoyamos en las terapias más modernas de la industria, como los <strong className="text-gold-300">Exosomas purificados</strong>, para reactivar el colágeno original de tu tez, y el revolucionario sistema <strong className="text-gold-300">HIFU</strong> para un lifting muscular libre de bisturí.
              </p>

              <p>
                Cada rincón de nuestra clínica ha sido diseñado para ofrecer un oasis de estricto refinamiento, paz mental y absoluta privacidad. Aquí, la precisión de la medicina estética se encuentra con la delicadeza del arte para esculpir resultados duraderos, naturales y sublimes.
              </p>
            </div>

            {/* THREE CORE VIRTUES GRID (Staggered dynamically) */}
            <motion.div 
              variants={listContainer}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6"
            >
              {highlightItems.map((item, idx) => (
                <motion.div 
                  variants={listItem}
                  key={idx} 
                  className="p-5 rounded-lg border border-gold-400/10 bg-black/40 hover:border-gold-400/25 hover:bg-gold-500/[0.02] transform hover:-translate-y-1 transition-all duration-300 group"
                >
                  <div className="p-3 w-fit rounded-lg bg-gold-400/5 border border-gold-400/10 mb-4 group-hover:bg-gold-400/10 transition-colors">
                    <item.icon className="h-5 w-5 text-gold-300" />
                  </div>
                  <h3 className="font-serif text-sm text-gold-200 font-semibold tracking-wide uppercase mb-2">{item.title}</h3>
                  <p className="font-sans text-xs text-gold-300/60 leading-relaxed font-light">{item.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* RIGHT COLUMN: INTERACTIVE BENTO CLINICAL HIGHLIGHTS */}
          <motion.div 
            initial={{ opacity: 0, x: 15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="lg:col-span-5 space-y-6"
          >
            
            {/* VITAL INFOCARD: CONTACT & DIRECTIONS */}
            <div className="relative overflow-hidden p-6 sm:p-7 rounded-2xl border border-gold-400/20 bg-gradient-to-b from-[#14100D] to-[#0A0806] shadow-xl space-y-6">
              
              <div className="absolute top-0 right-0 p-3">
                <Star className="h-5 w-5 text-gold-400 animate-pulse fill-gold-400/20" />
              </div>

              <div>
                <h3 className="font-serif text-lg tracking-wider text-gold-200 uppercase font-semibold">UBICACIÓN & ATENCIÓN</h3>
                <p className="text-[10px] text-gold-400 uppercase tracking-widest mt-1">Visítanos en el corazón de Arequipa</p>
              </div>

              <div className="space-y-4 font-sans text-xs">
                
                {/* Address Row 1 */}
                <div className="flex items-start gap-3.5 group">
                  <div className="p-2 w-fit rounded-lg bg-gold-500/10 border border-gold-500/15 text-gold-400 group-hover:bg-gold-500/15 shrink-0 transition-colors">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-gold-200 font-semibold uppercase tracking-wider text-[11xs]">DIRECCIÓN PREMIUM</p>
                    <p className="text-gold-100/70 font-light leading-relaxed">
                      República de Chile 102 - 2do piso Oficina 1<br />
                      Urb. La Negrita - Arequipa
                    </p>
                  </div>
                </div>

                {/* Telephone Dial Row */}
                <div className="flex items-start gap-3.5 group">
                  <div className="p-2 w-fit rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 group-hover:bg-emerald-500/20 shrink-0 transition-colors">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-gold-200 font-semibold uppercase tracking-wider text-[11xs]">WHATSAPP DIRECTO</p>
                    <p className="text-emerald-400/90 font-mono text-sm font-bold tracking-wide">
                      +51 957 154 742
                    </p>
                    <p className="text-gold-300/40 text-[9px] uppercase tracking-wider">Línea de agendas rápidas</p>
                  </div>
                </div>

                {/* Hours row */}
                <div className="flex items-start gap-3.5 group">
                  <div className="p-2 w-fit rounded-lg bg-gold-500/10 border border-gold-500/15 text-gold-400 shrink-0">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-gold-200 font-semibold uppercase tracking-wider text-[11xs]">HORARIOS EXCLUSIVOS</p>
                    <p className="text-gold-100/70 font-light">Lunes a Sábado: 9:00 AM - 8:00 PM</p>
                    <p className="text-gold-300/40 text-[9px] uppercase tracking-wider">Previa cita recomendada</p>
                  </div>
                </div>

              </div>

              <motion.button
                whileHover={{ scale: 1.02, filter: 'brightness(1.1)' }}
                whileTap={{ scale: 0.98 }}
                onClick={onOpenBooking}
                className="w-full inline-flex items-center justify-center gap-3 bg-gradient-to-r from-[#D4AF37] via-[#B88E2F] to-[#AA7C11] text-[#050403] font-sans text-[10px] uppercase font-extrabold tracking-[0.25em] py-4 rounded-xl transition-all duration-300 cursor-pointer shadow-lg shadow-gold-500/10"
              >
                <span>RESERVAR POR WHATSAPP</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#050403]" />
              </motion.button>

            </div>

            {/* SERVICES INJECTED DIRECT ACCORDION CARDS (Staggered dynamically) */}
            <div className="space-y-3.5">
              <div className="flex items-center justify-between px-1">
                <h4 className="font-serif text-xs uppercase text-gold-300 tracking-[0.2em] font-bold">TRATAMIENTOS DE ÉLITE</h4>
                <span className="font-sans text-[9px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 font-bold uppercase tracking-wider">Activos en Arequipa</span>
              </div>

              <motion.div 
                variants={listContainer}
                initial="hidden"
                animate="show"
                className="grid grid-cols-1 gap-2.5"
              >
                {treatments.map((tr, idx) => (
                  <motion.div
                    variants={listItem}
                    key={idx}
                    whileHover={{ x: 4, backgroundColor: 'rgba(184, 142, 47, 0.05)' }}
                    className="p-3.5 rounded-xl border border-gold-500/10 bg-black/30 hover:border-gold-400/20 transition-all duration-300 flex justify-between items-start gap-4 group"
                  >
                    <div className="space-y-1 text-left">
                      <span className="text-[8px] font-mono font-bold tracking-widest text-gold-400 uppercase bg-gold-400/5 px-2 py-0.5 rounded border border-gold-400/10">
                        {tr.category}
                      </span>
                      <h5 className="font-serif text-sm font-semibold text-gold-200 tracking-wide mt-1.5 group-hover:text-gold-100 transition-colors">
                        {tr.name}
                      </h5>
                      <p className="font-sans text-xs text-gold-300/50 leading-relaxed font-light">
                        {tr.detail}
                      </p>
                    </div>

                    <div className="p-1 rounded bg-gold-400/5 border border-gold-400/10 text-gold-400 self-center shrink-0">
                      <Check className="h-3.5 w-3.5 text-gold-300" />
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>

          </motion.div>

        </div>
      </div>
    </motion.div>
  );
}

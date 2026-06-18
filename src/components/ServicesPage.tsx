import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Calendar, ChevronLeft, ArrowRight, Check, Clock, User, Users, Info, HelpCircle } from 'lucide-react';

interface ServicesPageProps {
  onBack: () => void;
  onOpenBooking: () => void;
  onOpenBookingWithService?: (serviceName: string) => void;
}

type TabType = 'rituales' | 'head-spa' | 'masajes';

export default function ServicesPage({ onBack, onOpenBooking, onOpenBookingWithService }: ServicesPageProps) {
  const [activeSubTab, setActiveSubTab] = useState<TabType>('rituales');

  const handleBook = (name: string) => {
    if (onOpenBookingWithService) {
      onOpenBookingWithService(name);
    } else {
      onOpenBooking();
    }
  };

  // Tab definitions
  const tabs = [
    { id: 'rituales', name: 'RITUALES DE BELLEZA & BIENESTAR', description: 'Cuidado facial celular' },
    { id: 'head-spa', name: 'DIVAS HEAD SPA', description: 'Terapia capilar y relajación japonesa' },
    { id: 'masajes', name: 'DIVAS MASAJES', description: 'Pausas de reconexión corporal' },
  ];

  // Data
  const facials = [
    {
      name: 'Limpieza Facial Profunda',
      price: 'S/ 79',
      description: 'Elimina impurezas, exceso de grasa y células muertas para una piel limpia y saludable.',
      benefit: 'Purificación e hidratación primaria'
    },
    {
      name: 'Limpieza Facial Luxury',
      price: 'S/ 100',
      description: 'Experiencia premium que hidrata, suaviza y revitaliza la piel, dejando un efecto luminoso.',
      benefit: 'Luminosidad y suavidad extrema'
    },
    {
      name: 'Limpieza Facial Revitalizante',
      price: 'S/ 90',
      description: 'Revitaliza la piel cansada, mejora la textura y aporta frescura y luminosidad.',
      benefit: 'Renovación de piel cansada'
    }
  ];

  const specialTreatments = [
    {
      name: 'Tratamiento Despigmentante',
      price: 'S/ 100',
      description: 'Reduce manchas, unifica el tono y mejora la luminosidad de la piel de forma progresiva.',
      benefit: 'Tono uniforme libre de máculas'
    },
    {
      name: 'Coctel Pink Glow',
      price: 'S/ 200',
      description: 'Tratamiento avanzado que hidrata, ilumina y aporta un efecto rejuvenecedor celular instantáneo.',
      benefit: 'Efecto revitalizante inmediato'
    },
    {
      name: 'Exosomas V TECH',
      price: 'S/ 399',
      description: 'Regeneración profunda de la piel, estimulando la producción de colágeno y elastina.',
      benefit: 'Ciencia de vanguardia celular'
    },
    {
      name: 'Plasma Rico en Plaquetas',
      price: 'S/ 79',
      description: 'Potencia la regeneración celular y rejuvenece la textura de la piel de forma biológica.',
      benefit: 'Factores de crecimiento autólogos'
    },
    {
      name: 'HIFU Lifting Facial',
      price: 'S/ 229',
      description: 'Tensado y lifting no invasivo mediante ultrasonido de alta intensidad para un contorno firme.',
      benefit: 'Estructuración y firmeza SMAS'
    },
    {
      name: 'Plasma Capilar',
      price: 'S/ 80',
      description: 'Estimula la microcirculación y el crecimiento capilar, fortaleciendo la salud del cabello.',
      benefit: 'Tratamiento folicular intensivo'
    }
  ];

  const headSpaRituals = [
    {
      name: 'DIVAS CALMA',
      duration: '60 minutos',
      subtitle: 'Relajación profunda & equilibrio',
      benefit: 'Ideal para desconectar, soltar el estrés y recuperar la calma interior y el balance general.',
      price: 'S/ 160',
      duoPrice: 'S/ 300',
      includes: [
        'Head Spa estilo japonés',
        'Tratamiento capilar profesional',
        'Masajes profundos craneales, cuello, hombros y brazos',
        'Aquaterapia de chorros continuos',
        'Aromaterapia con aceites esenciales orgánicos',
        'Sonoterapia relajante integrada',
        'Limpieza energética áurica',
        'Bebida fría o caliente selecta de cortesía'
      ]
    },
    {
      name: 'DIVAS RENACER',
      duration: '1 hora 40 minutos',
      subtitle: 'Energía nueva & piel renovada',
      benefit: 'Un ritual de largo alcance para revitalizar profundamente la piel facial, relajar la mente y renovar la energía.',
      price: 'S/ 230',
      duoPrice: 'S/ 450',
      includes: [
        'Head Spa estilo japonés de lujo',
        'Tratamiento capilar profesional específico',
        'Masajes profundos craneales, cuello, hombros y brazos',
        'Limpieza facial profunda avanzada con aparatología',
        'Ozono vaporizador para dilatación de poros',
        'Dermaplaning de alta precisión exfoliante',
        'Estimulación con alta frecuencia',
        'Masajes faciales revitalizantes premium',
        'Mascarillas faciales profesionales de alta nutrición',
        'Aromaterapia orgánica',
        'Sonoterapia zen',
        'Aquaterapia',
        'Limpieza energética',
        'Bebida fría o caliente selecta de cortesía'
      ]
    },
    {
      name: 'DIVAS ARMONÍA TOTAL',
      duration: '2 horas',
      subtitle: 'Conexión completa cuerpo y mente',
      benefit: 'El ritual emblemático supremo de DIVAS. Estructura el cuerpo completo, el rostro y la energía en perfecta armonía.',
      price: 'S/ 290',
      duoPrice: 'S/ 560',
      includes: [
        'Head Spa estilo japonés de lujo completo',
        'Tratamiento capilar profesional reconstituyente',
        'Masajes profundos craneales, cuello, hombros y brazos',
        'Masajes profundos relajantes en piernas y pies',
        'Limpieza facial profunda con aparatología técnica',
        'Ozono vaporizador hidratante capilar y dérmico',
        'Dermaplaning exfoliante purificador',
        'Alta frecuencia descongestiva',
        'Masajes faciales reafirmantes modeladores',
        'Mascarillas faciales profesionales de alta gama adaptadas',
        'Aromaterapias de autor combinadas',
        'Sonoterapia profunda multisensorial',
        'Aquaterapia relajante',
        'Limpieza energética zen',
        'Bebida fría o caliente de cortesía con acompañamiento digestivo'
      ]
    }
  ];

  const massages = [
    {
      name: 'DIVAS CALMA EXPRESS',
      duration: '30 minutos',
      type: 'Masaje relajante',
      description: 'Ideal para soltar tensiones leves acumuladas en el día a día y regalarte una pausa consciente rápida.',
      price: 'S/ 40',
      includes: ['Masaje relajante corporal focalizado', 'Aromaterapia premium', 'Musicoterapia relajadora']
    },
    {
      name: 'DIVAS ALIVIO',
      duration: '30 minutos',
      type: 'Masaje descontracturante',
      description: 'Enfocado clínicamente en liberar contracturas musculares en cuello, espalda alta y hombros.',
      price: 'S/ 40',
      includes: ['Masaje descontracturante localizado intenso', 'Aromaterapia selectiva', 'Musicoterapia armónica']
    },
    {
      name: 'DIVAS EQUILIBRIO',
      duration: '60 minutos',
      type: 'Masaje relajante corporal completo',
      description: 'Relaja los grupos musculares mayores, mejora la circulación sanguínea de retorno y armoniza el bienestar físico del cuerpo.',
      price: 'S/ 80',
      includes: ['Masaje relajante corporal completo extendido', 'Aromaterapia orgánica', 'Musicoterapia de ambiente zen']
    },
    {
      name: 'DIVAS LIBERACIÓN',
      duration: '60 minutos',
      type: 'Masaje descontracturante profundo',
      description: 'Recomendado para altos niveles de estrés sostenido, sobrecarga física pesada y contracturas acumuladas.',
      price: 'S/ 80',
      includes: ['Masaje descontracturante profundo de tejido', 'Aromaterapia profunda', 'Musicoterapia antiestrés']
    },
    {
      name: 'DIVAS PLENITUD CORPORAL',
      duration: '90 minutos',
      type: 'Relajante + Descontracturante completo',
      description: 'La combinación perfecta de maniobras relajantes y descontracturantes para un descanso absoluto y alivio muscular completo.',
      price: 'S/ 120',
      includes: ['Masaje combinado cuerpo completo personalizado', 'Aromaterapia', 'Musicoterapia curada']
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="relative min-h-screen bg-[#050403] text-gold-100 pt-32 pb-24 overflow-x-hidden"
    >
      {/* Background Ambience Controls */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-gold-500/5 rounded-full blur-3xl pointer-events-none select-none" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full z-10">
        
        {/* BACK NAVIGATION BUTTON */}
        <motion.button
          whileHover={{ x: -4, color: '#f5efe6' }}
          onClick={onBack}
          className="inline-flex items-center gap-2 font-sans text-xs uppercase font-bold tracking-[0.25em] text-gold-300 mb-10 cursor-pointer select-none"
        >
          <ChevronLeft className="h-4 w-4 text-gold-400" />
          <span>Volver al Inicio</span>
        </motion.button>

        {/* HERO HEADER */}
        <div className="text-center mb-14 space-y-4">
          <div className="flex items-center justify-center gap-3">
            <span className="h-[1px] w-12 bg-gradient-to-r from-transparent to-gold-400/50" />
            <span className="font-serif text-gold-300 text-xs sm:text-sm tracking-[0.45em] uppercase font-light">
              Nuestros Servicios de Élite
            </span>
            <span className="h-[1px] w-12 bg-gradient-to-l from-transparent to-gold-400/50" />
          </div>
          
          <h1 className="font-serif text-[2.6rem] sm:text-5xl lg:text-7xl tracking-[0.08em] font-semibold text-gold-gradient leading-none uppercase">
            RITUALES DE BIENESTAR
          </h1>
          
          <p className="font-sans text-xs text-gold-300/40 uppercase tracking-[0.3em] max-w-xl mx-auto">
            Tratamientos diseñados científicamente para renovar tu piel y elevar tu energía
          </p>
        </div>

        {/* THREE PRIMARY CATEGORY LUXURY SELECTOR TAB */}
        <div className="flex justify-center mb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 p-1.5 rounded-xl border border-gold-500/20 bg-black/70 max-w-5xl w-full shadow-[0_4px_30px_rgba(0,0,0,0.8)]">
            {tabs.map((tab) => {
              const isSelected = activeSubTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveSubTab(tab.id as TabType)}
                  className={`relative px-5 py-4 rounded-lg text-left transition-all duration-300 cursor-pointer select-none group ${
                    isSelected 
                      ? 'bg-gradient-to-r from-gold-500/15 via-gold-400/5 to-transparent border border-gold-400/30 shadow-[0_0_20px_rgba(212,175,55,0.18)]' 
                      : 'border border-transparent hover:bg-gold-500/[0.04]'
                  }`}
                >
                  <p className={`font-serif text-xs sm:text-sm font-semibold tracking-wider transition-colors ${
                    isSelected ? 'text-gold-100 font-bold' : 'text-gold-100/60 group-hover:text-gold-200'
                  }`}>
                    {tab.name}
                  </p>
                  <p className="font-sans text-[10px] text-gold-400/40 uppercase tracking-widest mt-0.5 group-hover:text-gold-300/60 transition-colors">
                    {tab.description}
                  </p>
                  {isSelected && (
                    <div className="absolute top-2 right-2 h-2 w-2 rounded-full bg-gold-400 shadow-[0_0_12px_#D4AF37] animate-pulse" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* CONTENT SWITCH BOARD WITH ANIMATION */}
        <div className="min-h-[400px]">
          <AnimatePresence mode="wait">
            
            {/* TAB 1: RITUALES DE BELLEZA & BIENESTAR */}
            {activeSubTab === 'rituales' && (
              <motion.div
                key="tab-rituales"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-16"
              >
                
                {/* Intro subtitle */}
                <div className="max-w-3xl mx-auto text-center space-y-3">
                  <p className="font-serif text-gold-200 text-lg sm:text-xl tracking-wide">
                    En DIVAS, cada ritual está diseñado para regenerar la piel, equilibrar tu energía y desvelar tu verdadera luminosidad natural.
                  </p>
                  <div className="h-[1px] w-24 bg-gold-400/30 mx-auto" />
                </div>

                {/* Grid container */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                  
                  {/* Left block - services details */}
                  <div className="lg:col-span-8 space-y-12">
                    
                    {/* Category A: Limpiezas Faciales */}
                    <div className="space-y-6">
                      <div className="flex items-center gap-3">
                        <span className="h-6 w-[2px] bg-gold-400" />
                        <h3 className="font-serif text-lg tracking-wider font-semibold uppercase text-gold-100">
                          LIMPIEZAS FACIALES
                        </h3>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        {facials.map((srv, idx) => (
                          <div 
                            key={idx}
                            className="p-5 rounded-xl border border-gold-500/10 bg-black/30 hover:border-gold-400/20 transition-all duration-300 flex flex-col justify-between h-full group"
                          >
                            <div className="space-y-3">
                              <div className="flex justify-between items-start gap-2">
                                <h4 className="font-serif text-sm font-semibold tracking-wide text-gold-200 group-hover:text-gold-100 transition-colors">
                                  {srv.name}
                                </h4>
                                <span className="font-mono text-sm font-bold text-gold-300 shrink-0">
                                  {srv.price}
                                </span>
                              </div>
                              <p className="font-sans text-xs text-gold-300/50 leading-relaxed font-light">
                                {srv.description}
                              </p>
                            </div>
                            <div className="border-t border-gold-500/5 pt-3 mt-4 flex items-center justify-between gap-2">
                              <p className="font-sans text-[9px] uppercase tracking-widest text-gold-400/40">
                                Beneficio: <span className="text-gold-300/70 font-medium">{srv.benefit}</span>
                              </p>
                              <button
                                onClick={() => handleBook(srv.name)}
                                className="font-sans text-[9px] uppercase tracking-[0.16em] font-bold text-gold-200 hover:text-[#050403] bg-gold-400/10 hover:bg-[#B88E2F] border border-gold-400/20 px-2.5 py-1 rounded transition-all shrink-0 cursor-pointer"
                              >
                                Reservar
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Category B: Tratamientos Especiales */}
                    <div className="space-y-6">
                      <div className="flex items-center gap-3">
                        <span className="h-6 w-[2px] bg-gold-400" />
                        <h3 className="font-serif text-lg tracking-wider font-semibold uppercase text-gold-100">
                          TRATAMIENTOS ESPECIALES
                        </h3>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {specialTreatments.map((srv, idx) => (
                          <div 
                            key={idx}
                            className="p-5 rounded-xl border border-gold-500/10 bg-black/30 hover:border-gold-400/20 hover:bg-gold-500/5 transition-all duration-300 flex justify-between items-start gap-4 group"
                          >
                            <div className="space-y-2">
                              <h4 className="font-serif text-sm font-semibold tracking-wide text-gold-200 group-hover:text-gold-100 transition-colors">
                                {srv.name}
                              </h4>
                              <p className="font-sans text-xs text-gold-300/50 leading-relaxed font-light">
                                {srv.description}
                              </p>
                              <p className="font-sans text-[9px] uppercase tracking-widest text-gold-400/30 pt-1">
                                Efecto principal: <span className="text-gold-300/60 font-medium">{srv.benefit}</span>
                              </p>
                            </div>

                            <div className="text-right shrink-0 flex flex-col items-end gap-3 justify-between h-full min-h-[85px]">
                              <span className="block font-mono text-base font-bold text-gold-300 bg-gold-400/5 border border-gold-400/15 px-2.5 py-1 rounded">
                                {srv.price}
                              </span>
                              <button
                                onClick={() => handleBook(srv.name)}
                                className="font-sans text-[9px] uppercase tracking-[0.16em] font-bold text-gold-200 hover:text-[#050403] bg-gold-400/10 hover:bg-[#B88E2F] border border-gold-400/20 px-2.5 py-1 rounded transition-all shrink-0 cursor-pointer"
                              >
                                Reservar
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>

                  {/* Right block - reservation conditions card */}
                  <div className="lg:col-span-4 lg:sticky lg:top-36">
                    <div className="p-6 sm:p-7 rounded-2xl border border-gold-400/25 bg-gradient-to-b from-[#120E0B] to-[#080605] shadow-xl space-y-6">
                      <div>
                        <h4 className="font-serif text-base tracking-wider text-gold-200 uppercase font-semibold">
                          POLÍTICA DE RESERVAS
                        </h4>
                        <p className="text-[10px] text-gold-400 uppercase tracking-widest mt-1">DIVAS Estética Integral</p>
                      </div>

                      <div className="space-y-4 font-sans text-xs text-gold-100/80 leading-relaxed font-light">
                        
                        <div className="flex items-center gap-3 pb-3 border-b border-gold-500/10">
                          <Check className="h-4 w-4 text-gold-300 shrink-0" />
                          <p>Reserva tu espacio abonando un monto de <strong className="text-gold-200 font-semibold">S/ 50 por persona</strong>.</p>
                        </div>

                        <div className="flex items-center gap-3 pb-3 border-b border-gold-500/10">
                          <Check className="h-4 w-4 text-gold-300 shrink-0" />
                          <p>Medios de abono rápidos y seguros: <strong className="text-emerald-400 font-semibold">Yape</strong> o transferencia directa.</p>
                        </div>

                        <div className="flex items-center gap-3 pb-3 border-b border-gold-500/10">
                          <Check className="h-4 w-4 text-gold-300 shrink-0" />
                          <p>El monto depositado <strong className="text-gold-200 font-semibold">se descuenta totalmente</strong> del valor el día de tu sesión.</p>
                        </div>

                        <div className="flex items-center gap-3 pb-3 border-b border-gold-500/10">
                          <Check className="h-4 w-4 text-gold-300 shrink-0" />
                          <p>Para confirmar tu cita, envíanos el comprobante de pago junto con tus nombres completos.</p>
                        </div>

                        <div className="flex items-center gap-3">
                          <Check className="h-4 w-4 text-gold-300 shrink-0" />
                          <p>Los cupos diarios de atención personalizada son <strong className="text-gold-200 font-semibold">limitados</strong>.</p>
                        </div>

                      </div>

                      <div className="bg-gold-500/5 border border-gold-400/10 rounded-lg p-3 text-center">
                        <p className="text-[10px] uppercase tracking-wider text-gold-300 font-medium">Asistencia y consultoría gratuita</p>
                        <p className="font-mono text-xs text-gold-200 mt-1">Llámanos al +51 957 154 742</p>
                      </div>

                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => onOpenBooking()}
                        className="w-full inline-flex items-center justify-center gap-3 bg-gradient-to-r from-[#D4AF37] via-[#B88E2F] to-[#AA7C11] hover:brightness-110 text-[#050403] font-sans text-[10px] uppercase font-extrabold tracking-[0.25em] py-4 rounded-xl transition-all duration-300 cursor-pointer shadow-lg shadow-gold-500/10"
                      >
                        <span>RESERVAR POR WHATSAPP</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#050403]" />
                      </motion.button>
                    </div>
                  </div>

                </div>

              </motion.div>
            )}

            {/* TAB 2: DIVAS HEAD SPA */}
            {activeSubTab === 'head-spa' && (
              <motion.div
                key="tab-head-spa"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-12"
              >
                
                {/* Intro Subtitle with unisex mention */}
                <div className="max-w-3xl mx-auto text-center space-y-4">
                  <span className="font-sans text-[9px] uppercase tracking-[0.3em] bg-gold-400/10 text-gold-300 px-3 py-1 rounded-full border border-gold-400/20 font-bold">
                    PARA MUJERES Y HOMBRES
                  </span>
                  
                  <h3 className="font-serif text-lg sm:text-2xl text-gold-200 font-light max-w-xl mx-auto leading-relaxed">
                    En DIVAS, el bienestar no tiene género. Cada ritual está curado para disolver tensiones, purificar y renovar el cuero cabelludo.
                  </h3>
                  
                  <div className="h-[1px] w-24 bg-gold-400/30 mx-auto" />
                </div>

                {/* Staggered Vertical List detailing Head Spas */}
                <div className="grid grid-cols-1 gap-12 max-w-5xl mx-auto pt-4">
                  {headSpaRituals.map((ritual, idx) => (
                    <div 
                      key={idx}
                      className="relative overflow-hidden p-6 sm:p-9 rounded-2xl border border-gold-500/15 bg-black/40 hover:border-gold-400/30 hover:bg-[#0c0a08]/40 transition-all duration-500 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center group"
                    >
                      {/* Ribbon banner */}
                      <div className="absolute top-0 left-0 bg-gold-400 px-3 py-1 text-[#050403] font-sans text-[9px] uppercase font-bold tracking-widest rounded-br">
                        RITUAL EXCLUSIVO {idx + 1}
                      </div>

                      {/* Header Left Column */}
                      <div className="lg:col-span-5 space-y-4">
                        <div className="flex items-center gap-2 pt-2">
                          <Clock className="h-3.5 w-3.5 text-gold-400" />
                          <span className="font-mono text-xs text-gold-300 font-semibold uppercase tracking-wider">{ritual.duration}</span>
                        </div>

                        <div className="space-y-1">
                          <h4 className="font-serif text-2xl sm:text-3xl font-bold tracking-wider text-gold-200">
                            {ritual.name}
                          </h4>
                          <p className="font-serif text-sm text-gold-300 italic font-medium">
                            {ritual.subtitle}
                          </p>
                        </div>

                        <p className="font-sans text-xs leading-relaxed text-gold-300/60 font-light">
                          {ritual.benefit}
                        </p>

                        {/* Price tier matrix */}
                        <div className="grid grid-cols-2 gap-4 pr-6 pt-2">
                          <div className="border border-gold-500/10 bg-[#050403]/70 p-3 rounded-lg flex items-center gap-3">
                            <User className="h-4 w-4 text-gold-400 shrink-0" />
                            <div>
                              <p className="text-[8px] uppercase tracking-widest text-gold-400/40 leading-none">Individual</p>
                              <p className="font-mono text-sm font-bold text-gold-200 mt-1 leading-none">{ritual.price}</p>
                            </div>
                          </div>

                          <div className="border border-gold-500/10 bg-[#050403]/70 p-3 rounded-lg flex items-center gap-3">
                            <Users className="h-4 w-4 text-gold-400 shrink-0" />
                            <div>
                              <p className="text-[8px] uppercase tracking-widest text-gold-400/40 leading-none">Sesión Dúo</p>
                              <p className="font-mono text-sm font-bold text-gold-200 mt-1 leading-none">{ritual.duoPrice}</p>
                            </div>
                          </div>
                        </div>

                        <div className="pt-3">
                          <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => handleBook(ritual.name)}
                            className="inline-flex items-center gap-2.5 cursor-pointer bg-gold-400/10 hover:bg-[#B88E2F] border border-gold-400/25 hover:border-transparent hover:text-[#050403] text-gold-200 font-sans text-[9px] uppercase font-bold tracking-widest px-6 py-3 rounded transition-all duration-300"
                          >
                            <span>RESERVAR POR WHATSAPP</span>
                            <ArrowRight className="h-3 w-3 text-gold-400 hover:text-[#050403]" />
                          </motion.button>
                        </div>
                      </div>

                      {/* Included Items Right Column */}
                      <div className="lg:col-span-7 bg-[#050403]/55 border border-gold-500/10 rounded-xl p-5 sm:p-6 self-stretch flex flex-col justify-center">
                        <p className="font-serif text-xs uppercase text-gold-300 tracking-[0.15em] font-bold mb-4">
                          ¿Qué incluye este viaje sensorial?
                        </p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 text-xs font-sans text-gold-100/70 font-light">
                          {ritual.includes.map((incl, incIdx) => (
                            <div key={incIdx} className="flex items-start gap-2 py-0.5">
                              <span className="h-1.5 w-1.5 rounded-full bg-gold-400 shrink-0 mt-1.5 opacity-80" />
                              <span className="leading-snug">{incl}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>
                  ))}
                </div>

              </motion.div>
            )}

            {/* TAB 3: DIVAS MASAJES */}
            {activeSubTab === 'masajes' && (
              <motion.div
                key="tab-masajes"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-12"
              >
                
                {/* Intro Title */}
                <div className="max-w-3xl mx-auto text-center space-y-4">
                  <span className="font-sans text-[9px] uppercase tracking-[0.3em] bg-gold-400/10 text-gold-300 px-3 py-1 rounded-full border border-gold-400/20 font-bold">
                    PAUSAS DE BIENESTAR CORPORAL • UNISEX
                  </span>
                  
                  <h3 className="font-serif text-lg sm:text-2xl text-gold-200 font-light max-w-xl mx-auto leading-relaxed">
                    Masajes terapéuticos de profundidad milimétrica adaptados a tus necesidades de recuperación y relajamiento muscular.
                  </h3>
                  
                  <div className="h-[1px] w-24 bg-gold-400/30 mx-auto" />
                </div>

                {/* Grid Layout of Massages */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                  {massages.map((msg, idx) => (
                    <div 
                      key={idx}
                      className="p-6 rounded-2xl border border-gold-500/10 bg-black/30 hover:border-gold-400/30 hover:bg-[#0c0a08]/30 transition-all duration-300 flex flex-col justify-between group"
                    >
                      <div className="space-y-4">
                        
                        {/* Title and Badge */}
                        <div className="space-y-1">
                          <div className="flex justify-between items-start gap-2">
                            <span className="font-sans text-[8px] font-bold tracking-widest text-gold-400 uppercase bg-gold-400/10 px-2.5 py-0.5 rounded border border-gold-400/10 block w-fit">
                              {msg.type}
                            </span>
                            
                            <div className="flex items-center gap-1.5 text-[10px] text-gold-400/70 font-mono">
                              <Clock className="h-3.5 w-3.5 text-gold-400/50" />
                              <span>{msg.duration}</span>
                            </div>
                          </div>

                          <h4 className="font-serif text-lg font-bold tracking-wider text-gold-200 group-hover:text-gold-100 transition-colors pt-2">
                            {msg.name}
                          </h4>
                        </div>

                        {/* Description */}
                        <p className="font-sans text-xs text-gold-300/50 leading-relaxed font-light">
                          {msg.description}
                        </p>

                        {/* What includes micro list */}
                        <div className="space-y-1.5 border-t border-gold-500/5 pt-3.5">
                          <p className="text-[9px] uppercase tracking-widest text-gold-400/40 font-bold mb-1">Ritual complementario:</p>
                          {msg.includes.map((inc, incIdx) => (
                            <div key={incIdx} className="flex items-center gap-2 text-[11px] text-gold-100/60 font-light">
                              <span className="h-1 w-1 rounded-full bg-gold-400/60 shrink-0" />
                              <span>{inc}</span>
                            </div>
                          ))}
                        </div>

                      </div>

                      {/* Bottom price and booking row */}
                      <div className="flex items-center justify-between border-t border-gold-500/5 pt-4 mt-6">
                        <div>
                          <p className="text-[8px] uppercase tracking-widest text-gold-400/30 leading-none">Inversión</p>
                          <p className="font-mono text-base font-bold text-gold-200 mt-1 leading-none">{msg.price}</p>
                        </div>

                        <button 
                          onClick={() => handleBook(msg.name)}
                          className="font-sans text-[9px] uppercase tracking-[0.16em] font-bold text-gold-200 hover:text-[#050403] bg-gold-400/10 hover:bg-[#B88E2F] border border-gold-400/20 px-3 py-1.5 rounded transition-all duration-300 flex items-center gap-1.5 cursor-pointer shrink-0"
                        >
                          <span>RESERVAR</span>
                          <ArrowRight className="h-3 w-3 shrink-0" />
                        </button>
                      </div>

                    </div>
                  ))}
                </div>

              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>
    </motion.div>
  );
}

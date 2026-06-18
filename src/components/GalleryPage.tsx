import { motion } from 'motion/react';
import { ChevronLeft, Play, Image as ImageIcon, Sparkles, RefreshCw, ZoomIn, Film } from 'lucide-react';

interface GalleryPageProps {
  onBack: () => void;
  onOpenBooking: () => void;
}

export default function GalleryPage({ onBack, onOpenBooking }: GalleryPageProps) {
  // Premium video content (Row of 2)
  const videoMedia = [
    {
      id: 'vid-1',
      title: 'CÓMO LLEGAR A DIVAS',
      description: 'Ubicación oficial y ruta de acceso a nuestras instalaciones premium en Arequipa. Descubre cómo encontrarnos fácilmente.',
      duration: '0:45',
      category: 'UBICACIÓN',
      url: 'https://cdn.builder.io/o/assets%2F16c6daff8be244e582d1970211723c2d%2Ffc66442ffca74e3781398224dd144320?alt=media&token=4d5830c7-d1c7-4364-b240-42f2e5c1ef35&apiKey=16c6daff8be244e582d1970211723c2d'
    },
    {
      id: 'vid-2',
      title: 'RESULTADOS ASOMBROSOS EN DIRECTO',
      description: 'Testimonio visual de los increíbles resultados que nuestras clientas disfrutan tras sus tratamientos.',
      duration: '1:12',
      category: 'TESTIMONIO REAL',
      url: 'https://cdn.builder.io/o/assets%2F16c6daff8be244e582d1970211723c2d%2Fcea2305448354a1092f5cad3c51b4ada?alt=media&token=2aa63aae-2820-4086-9f5a-788fe931b757&apiKey=16c6daff8be244e582d1970211723c2d'
    }
  ];

  // Premium placeholders for image frames (Rows of 3)
  const imageMedia = [
    {
      id: 'img-1',
      title: 'RESULTADOS REALES: REJUVENECIMIENTO',
      description: 'Lifting biológico sin cirugía mediante combinación HIFU + Exosomas bioactivos.',
      aspect: 'Antes / Después',
      category: 'FACIAL'
    },
    {
      id: 'img-2',
      title: 'PERFILADO FACIAL ENZIMÁTICO',
      description: 'Tratamiento de reducción de grasa focalizada y definición del óvalo facial con enzimas recombinantes.',
      aspect: 'Alta Definición',
      category: 'ESCULTURA'
    },
    {
      id: 'img-3',
      title: 'LUMINOSIDAD MÁXIMA PINK GLOW',
      description: 'Hidratación nutritiva profunda y aclarado de ojeras tras 3 sesiones de meso-coctel vitamínico.',
      aspect: 'Área Periocular',
      category: 'LUMINOSIDAD'
    },
    {
      id: 'img-4',
      title: 'LIMPIEZA FACIAL HIDRATACIÓN MOLECULAR',
      description: 'Renovación dermo-epidérmica exhaustiva y extracción ultrasónica de impurezas.',
      aspect: 'Textura Renovada',
      category: 'CUIDADO'
    },
    {
      id: 'img-5',
      title: 'DISEÑO ARTÍSTICO DE PESTAÑAS & CEJAS',
      description: 'Efecto mirada de impacto con extensiones de seda premium y micro-pigmentación simétrica hito a hito.',
      aspect: 'Estilismo Premium',
      category: 'MIRADA'
    },
    {
      id: 'img-6',
      title: 'NUESTRA CABINA PREMIUM PRIVATE SPA',
      description: 'Ambiente climatizado, aromatizado con esencias naturales y música ambiental relajante.',
      aspect: 'Oasis de Bienestar',
      category: 'INSTALACIONES'
    }
  ];

  // Snappy, highly responsive staggered group animations
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.98, y: 12 },
    show: {
      opacity: 1,
      scale: 1,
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
      {/* Background radial effects */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-gradient-to-tr from-gold-500/5 via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-gradient-to-br from-gold-400/5 via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full z-10">
        
        {/* BACK NAVIGATION BUTTON */}
        <motion.button
          whileHover={{ x: -4, scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          onClick={onBack}
          className="inline-flex items-center gap-2 text-gold-300/60 hover:text-gold-200 font-sans text-[10px] uppercase tracking-widest mb-8 cursor-pointer border border-gold-500/10 px-4 py-2 rounded-full bg-black/40 hover:bg-gold-500/5 transition-all"
        >
          <ChevronLeft className="h-4 w-4 text-gold-400" />
          <span>Volver al Inicio</span>
        </motion.button>

        {/* SECTION HEADER */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="text-center md:text-left mb-16"
        >
          <span className="font-sans text-[10px] sm:text-[11px] font-extrabold tracking-[0.3em] text-gold-400 uppercase block mb-3 animate-pulse">
            Resultados Reales & Experiencias
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-gold-200 tracking-wide uppercase leading-tight">
            NUESTRA GALERÍA
          </h1>
          <p className="font-sans text-xs sm:text-sm text-gold-300/40 uppercase tracking-widest mt-2">
            Marcos Interactivos para Imágenes de Antes/Después y Videos Demostrativos
          </p>
        </motion.div>

        {/* CONTENT SECTIONS CONTAINER */}
        <div className="space-y-16">
          
          {/* SECTION 1: VIDEOS (ROW OF 2) */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Film className="h-5 w-5 text-gold-400 shrink-0" />
              <h2 className="font-serif text-sm uppercase tracking-[0.22em] text-gold-200 font-bold">
                VIDEOS & PROCEDIMIENTOS (Fila de 2)
              </h2>
              <span className="h-[1px] bg-gold-500/15 flex-grow" />
              <span className="text-[9px] font-sans text-gold-300/50 uppercase tracking-widest font-bold">ALTA RESIDENCIA</span>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="flex flex-col lg:flex-row gap-8 justify-center items-start"
            >
              {videoMedia.map((video) => (
                <motion.div
                  key={video.id}
                  variants={itemVariants}
                  whileHover={{ y: -4 }}
                  className="w-full lg:w-80 rounded-2xl border border-gold-500/15 bg-black/40 hover:border-gold-400/35 overflow-hidden transition-all duration-300 shadow-[0_4px_30px_rgba(0,0,0,0.8)] group relative"
                >
                  {/* Outer Video Glow Border Effect */}
                  <div className="absolute inset-x-0 bottom-0 h-[1.5px] bg-gradient-to-r from-transparent via-gold-400/20 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />

                  {/* Video Player Container - Vertical Format */}
                  <div className="aspect-[9/16] w-full bg-black relative overflow-hidden border-b border-gold-500/10">
                    <video
                      src={video.url}
                      className="w-full h-full object-cover"
                      controls
                      playsInline
                    />

                    <div className="absolute left-4 top-4 z-10">
                      <span className="text-[8px] font-mono font-bold tracking-widest text-[#FFF6E0] bg-gold-500/20 px-2.5 py-1 rounded border border-gold-400/30 uppercase">
                        {video.category}
                      </span>
                    </div>
                  </div>

                  {/* Information Panel */}
                  <div className="p-6 space-y-2 text-left">
                    <h3 className="font-serif text-sm font-semibold tracking-wider text-gold-100 uppercase group-hover:text-gold-200 transition-colors">
                      {video.title}
                    </h3>
                    <p className="font-sans text-xs text-gold-300/60 leading-relaxed font-light">
                      {video.description}
                    </p>
                    <div className="pt-2 flex items-center gap-1.5 text-gold-400/80 text-[9px] font-sans tracking-widest uppercase">
                      <Play className="h-3.5 w-3.5 fill-current" />
                      <span>Formato Original del Celular</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* SECTION 2: REVIEWS / RESEÑAS */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Sparkles className="h-5 w-5 text-gold-400 shrink-0" />
              <h2 className="font-serif text-sm uppercase tracking-[0.22em] text-gold-200 font-bold">
                RESEÑAS DE NUESTRAS CLIENTAS
              </h2>
              <span className="h-[1px] bg-gold-500/15 flex-grow" />
              <span className="text-[9px] font-sans text-gold-300/50 uppercase tracking-widest font-bold">OPINIONES VERIFICADAS</span>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {[
                {
                  id: 'review-1',
                  name: 'Guillermo Mendoza',
                  rating: 5,
                  text: 'Excelente Servicio.',
                  date: 'Hace 7 meses',
                  isNew: false
                },
                {
                  id: 'review-2',
                  name: 'Aldo Marquez',
                  rating: 5,
                  text: 'Buena estetica integral, muy buena la atencion',
                  date: 'Hace 7 meses',
                  isNew: false
                },
                {
                  id: 'review-3',
                  name: 'Jessika Velasquez',
                  rating: 5,
                  text: 'Excelente atención',
                  date: 'Hace 7 meses',
                  isNew: false
                },
                {
                  id: 'review-4',
                  name: 'Maribel Ataurima Mañuico',
                  rating: 5,
                  text: 'Recomendando muy bien atención de las señoritas y los ambientes muy bonitos y limpios',
                  date: 'Hace 5 días',
                  isNew: true
                }
              ].map((review) => (
                <motion.div
                  key={review.id}
                  variants={itemVariants}
                  whileHover={{ y: -4 }}
                  className="rounded-2xl border border-gold-500/15 bg-black/40 hover:border-gold-400/35 overflow-hidden transition-all duration-300 shadow-[0_4px_30px_rgba(0,0,0,0.8)] group relative"
                >
                  {/* Outer Review Glow Border Effect */}
                  <div className="absolute inset-x-0 bottom-0 h-[1.5px] bg-gradient-to-r from-transparent via-gold-400/20 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />

                  {/* Review Content */}
                  <div className="p-6 space-y-4 text-left relative">
                    {/* New Badge */}
                    {review.isNew && (
                      <div className="absolute top-4 right-4">
                        <span className="text-[8px] font-mono font-bold tracking-widest text-[#FFF6E0] bg-gold-500/30 px-2.5 py-1 rounded border border-gold-400/40 uppercase">
                          Nueva
                        </span>
                      </div>
                    )}

                    {/* Stars Rating */}
                    <div className="flex items-center gap-1">
                      {[...Array(review.rating)].map((_, i) => (
                        <span key={i} className="text-gold-400 text-lg">★</span>
                      ))}
                    </div>

                    {/* Review Text */}
                    <p className="font-sans text-sm text-gold-100/90 leading-relaxed font-light italic">
                      "{review.text}"
                    </p>

                    {/* Separator */}
                    <div className="h-[1px] bg-gradient-to-r from-gold-500/20 via-gold-500/5 to-transparent" />

                    {/* Review Meta */}
                    <div className="space-y-1 pt-2">
                      <h4 className="font-serif text-sm font-semibold text-gold-200 group-hover:text-gold-100 transition-colors">
                        {review.name}
                      </h4>
                      <p className="font-sans text-xs text-gold-300/60">
                        {review.date}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

        </div>

        {/* CALL TO ACTION FLOATING PORTAL */}
        <div className="mt-20 p-1 rounded-2xl bg-gradient-to-r from-[#D4AF37] via-[#B88E2F] to-[#AA7C11] overflow-hidden shadow-2xl shadow-gold-500/10">
          <div className="rounded-[14px] bg-[#0A0705] p-6 text-center space-y-4">
            <p className="font-serif text-lg text-gold-100 font-medium uppercase tracking-wide">
              ¿Listo para Ver tus Propios Resultados Brillantes?
            </p>
            <p className="font-sans text-xs text-gold-300/60 leading-relaxed max-w-lg mx-auto">
              Diseñamos un plan clínicamente adaptado a tus necesidades únicas para restaurar la juventud natural de tu fisonomía. Escríbenos para una cita exprés.
            </p>
            
            <div className="inline-flex justify-center pt-2">
              <motion.button
                whileHover={{ scale: 1.02, filter: 'brightness(1.1)' }}
                whileTap={{ scale: 0.98 }}
                onClick={onOpenBooking}
                className="cursor-pointer font-sans text-[11px] uppercase font-extrabold tracking-[0.25em] text-[#050403] bg-gradient-to-r from-[#D4AF37] via-[#B88E2F] to-[#AA7C11] py-3.5 px-10 rounded-xl transition-all shadow-md flex items-center justify-center gap-2.5 mx-auto"
              >
                <span>AGENDAR TRATAMIENTO</span>
                <Play className="h-3 w-3 fill-currentColor text-[#050403]" />
              </motion.button>
            </div>
          </div>
        </div>

      </div>
    </motion.div>
  );
}

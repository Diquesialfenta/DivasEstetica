import { motion } from 'motion/react';
import { ChevronLeft, MapPin, Clock, Phone, Mail, Sparkles, ArrowRight, Instagram, Youtube, HelpCircle } from 'lucide-react';
import { redirectToWhatsApp } from '../utils/whatsapp';

interface ContactPageProps {
  onBack: () => void;
  onOpenBooking: () => void;
}

export default function ContactPage({ onBack, onOpenBooking }: ContactPageProps) {
  const socialLinks = [
    {
      name: 'Instagram',
      label: '@divasesteticaintegralaqp',
      url: 'https://www.instagram.com/divasesteticaintegralaqp/',
      icon: Instagram,
      color: 'hover:text-pink-500'
    },
    {
      name: 'TikTok',
      label: '@divasesteticaintegralaqp',
      url: 'https://www.tiktok.com/@divasesteticaintegralaqp?fbclid=IwY2xjawShCNpleHRuA2FlbQIxMABicmlkETJoNmRWUlJ5eDRQYUxqOHNxc3J0YwZhcHBfaWQQMjIyMDM5MTc4ODIwMDg5MgABHpVZUj1gYn4snOMvOMn6nR9HuG_8tKULw9JhW9v-_FuOTUtB0bXJugsm2YlF_aem_5kSwDUGsjyYxHb5PCmE-gA',
      // Inline TikTok SVG Icon
      customIcon: (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.02 1.76 4.05 1.12.97 2.61 1.48 4.1 1.47v3.9c-.87-.01-1.74-.2-2.54-.53-.8-.32-1.52-.82-2.12-1.46v5.82c.04 1.41-.31 2.82-1.02 4.02-.71 1.19-1.78 2.12-3.04 2.67-1.26.54-2.67.66-4 .34-1.33-.31-2.53-1.08-3.41-2.17C5.07 17.06 4.54 15.39 4.67 13.7c.13-1.7 1-3.26 2.38-4.28 1.39-1.02 3.16-1.4 4.86-.98C12.4 8.57 12.5 9 12.5 9.49c-.01.99-.01 1.99-.02 2.98-.79-.24-1.63-.16-2.35.21-.73.37-1.29 1.02-1.56 1.8-.28.78-.23 1.65.13 2.38.35.73.99 1.28 1.77 1.52.78.24 1.63.13 2.34-.31.7-.44 1.18-1.16 1.34-1.97.05-1.13.03-2.25.04-3.38V.02z"/>
        </svg>
      ),
      color: 'hover:text-cyan-400'
    },
    {
      name: 'YouTube',
      label: 'DIVAS Estética Integral',
      url: 'https://www.youtube.com/@DIVASESTETICAINTEGRAL',
      icon: Youtube,
      color: 'hover:text-red-500'
    }
  ];

  const highlights = [
    'HIFU / Exosomas / PRP / Enzimas Licuadoras',
    'PINK GLOW / LIMPIEZA FACIAL PROFUNDA',
    'Micropigmentación avanzada / Pestañas de lujo'
  ];

  // Faster, snappier stagering variants
  const listContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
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

        {/* SECTION HEADER WITH LOGO */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="text-center md:text-left mb-12 flex flex-col md:flex-row items-center md:items-start gap-8"
        >
          <div className="flex-shrink-0">
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              src="https://cdn.builder.io/api/v1/image/assets%2F16c6daff8be244e582d1970211723c2d%2F3b72bd6cf61f429e88aea77a5794457f?format=webp&width=300&height=300"
              alt="DIVAS Logo"
              className="h-48 w-48 rounded-full object-cover border-2 border-gold-400/60 shadow-2xl shadow-gold-500/30 hover:shadow-gold-500/50 transition-all"
            />
          </div>

          <div className="flex-1">
            <span className="font-sans text-[10px] sm:text-[11px] font-extrabold tracking-[0.3em] text-[#B88E2F] uppercase block mb-3 animate-pulse">
              Atención de Alta Gama
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-gold-200 tracking-wide uppercase leading-tight">
              CONTACTO Y UBICACIÓN
            </h1>
            <p className="font-sans text-xs sm:text-sm text-gold-300/40 uppercase tracking-widest mt-2">
              El portal a tu transformación integral • Arequipa
            </p>
          </div>
        </motion.div>

        {/* GRID LAYOUT IN 2 COLUMNS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT SIDE: DETAILED CONTACT INFORMATION & REDES */}
          <motion.div 
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="lg:col-span-5 space-y-6"
          >
            
            {/* CARD 1: MAIN INFO HEADER */}
            <div className="rounded-2xl border border-gold-400/15 bg-[#0C0907] p-6 lg:p-8 relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 h-12 w-12 bg-gradient-to-bl from-gold-500/5 to-transparent rounded-tr-2xl" />
              
              <div className="flex items-center gap-3 mb-6">
                <div className="h-10 w-10 border border-[#B88E2F]/30 bg-[#B88E2F]/5 rounded-full flex items-center justify-center shrink-0">
                  <Sparkles className="h-5 w-5 text-[#B88E2F] animate-spin-slow" />
                </div>
                <div>
                  <h3 className="font-serif text-lg text-gold-200 tracking-wide uppercase">DIVAS Estética Integral</h3>
                  <p className="text-[9px] text-gold-300/40 uppercase tracking-wider font-semibold">Especialistas en Rejuvenecimiento Celular</p>
                </div>
              </div>

              <div className="space-y-4">
                {highlights.map((hlt, idx) => (
                  <div key={idx} className="flex gap-2.5 items-start">
                    <span className="text-[#B88E2F] font-mono font-bold shrink-0 pt-0.5">✦</span>
                    <p className="font-sans text-xs text-gold-100/80 leading-relaxed font-light">
                      {hlt}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* CARD 2: REDES SOCIALES & DIRECT DIGITAL CHANNELS */}
            <div className="rounded-2xl border border-gold-400/10 bg-[#0C0907] p-6 lg:p-8 space-y-5 shadow-xl">
              <h3 className="font-serif text-sm text-gold-200 uppercase tracking-wider border-b border-gold-500/10 pb-3">
                Canales Digitales Oficiales
              </h3>
              
              {/* SOCIAL BUTTON LINKS */}
              <motion.div 
                variants={listContainer}
                initial="hidden"
                animate="show"
                className="space-y-3.5"
              >
                {socialLinks.map((link, idx) => {
                  const IconComp = link.icon;
                  return (
                    <motion.a
                      variants={listItem}
                      key={idx}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center justify-between p-3.5 rounded-xl border border-gold-400/5 bg-black/40 hover:bg-gold-500/[0.04] transition-all duration-300 group`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`h-8 w-8 rounded-lg border border-gold-500/15 bg-gold-500/5 text-gold-300 group-hover:text-gold-200 flex items-center justify-center transition-colors shrink-0 ${link.color}`}>
                          {IconComp ? <IconComp className="h-4 w-4" /> : link.customIcon}
                        </div>
                        <div>
                          <p className="font-serif text-xs text-gold-100 group-hover:text-gold-200 font-medium transition-colors">
                            {link.name}
                          </p>
                          <p className="font-sans text-[10px] text-gold-300/40">
                            {link.label}
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="h-3.5 w-3.5 text-gold-400/30 group-hover:text-gold-300 group-hover:translate-x-1 duration-300 shrink-0" />
                    </motion.a>
                  );
                })}
              </motion.div>

              {/* EMAIL & CALL DIRECT INTEGRATION */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <motion.a
                  whileHover={{ scale: 1.01, backgroundColor: 'rgba(184, 142, 47, 0.03)' }}
                  href="mailto:divasesteticaintegralaqp@gmail.com"
                  className="flex items-center gap-3 p-3 rounded-xl border border-gold-400/5 bg-black/40 transition-all"
                >
                  <Mail className="h-4 w-4 text-[#B88E2F] shrink-0" />
                  <div className="min-w-0">
                    <p className="font-sans text-[8px] uppercase tracking-widest text-gold-300/40">Escríbenos</p>
                    <p className="font-sans text-[10px] text-gold-200 truncate font-semibold">divasesteticaintegralaqp@gmail.com</p>
                  </div>
                </motion.a>

                <motion.a
                  whileHover={{ scale: 1.01, backgroundColor: 'rgba(184, 142, 47, 0.03)' }}
                  href="tel:957154742"
                  className="flex items-center gap-3 p-3 rounded-xl border border-gold-400/5 bg-black/40 transition-all"
                >
                  <Phone className="h-4 w-4 text-[#B88E2F] shrink-0" />
                  <div className="min-w-0">
                    <p className="font-sans text-[8px] uppercase tracking-widest text-gold-300/40">Teléfono Directo</p>
                    <p className="font-sans text-[10px] text-gold-200 font-semibold">+51 957 154 742</p>
                  </div>
                </motion.a>
              </div>

            </div>

          </motion.div>

          {/* RIGHT SIDE: BEAUTIFUL DETAILED GEOLOCATION MAP & CLINIC INFO */}
          <motion.div 
            initial={{ opacity: 0, x: 15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="lg:col-span-7 space-y-6"
          >
            
            <div className="rounded-2xl border border-gold-400/15 bg-[#0C0907] p-6 lg:p-8 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 h-12 w-12 bg-gradient-to-bl from-gold-500/5 to-transparent rounded-tr-2xl pointer-events-none" />
              
              <h3 className="font-serif text-lg text-gold-200 uppercase tracking-wider mb-5 flex items-center gap-2">
                <MapPin className="h-5 w-5 text-[#B88E2F] shrink-0" />
                <span>Nuestra Clínica Estética</span>
              </h3>

              <div className="space-y-4 mb-6">
                <div className="p-3.5 rounded-xl border border-[#B88E2F]/10 bg-black/60 flex items-start gap-3">
                  <MapPin className="h-4.5 w-4.5 text-[#B88E2F] shrink-0 mt-0.5 animate-bounce" />
                  <div>
                    <p className="font-sans text-[10px] text-gold-300/40 uppercase tracking-widest font-bold">Dirección Oficial</p>
                    <p className="font-sans text-xs text-gold-100 font-medium mt-1 leading-relaxed">
                      República de Chile 102 - 2do piso Oficina 1
                    </p>
                    <p className="font-sans text-xs text-gold-300/80 leading-relaxed font-light">
                      Urb. La Negrita - Arequipa, Perú
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-3.5 rounded-xl border border-gold-400/5 bg-black/60 flex items-start gap-3">
                    <Clock className="h-4.5 w-4.5 text-[#B88E2F] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-sans text-[10px] text-gold-300/40 uppercase tracking-widest font-bold">Horario Semanal</p>
                      <p className="font-sans text-xs text-gold-100 font-medium mt-1">
                        Lunes a Sábado
                      </p>
                      <p className="font-sans text-[11px] text-gold-300/70">
                        09:00 AM - 08:00 PM
                      </p>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl border border-gold-400/5 bg-black/60 flex items-start gap-3">
                    <HelpCircle className="h-4.5 w-4.5 text-[#B88E2F] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-sans text-[10px] text-gold-300/40 uppercase tracking-widest font-bold">Modalidad</p>
                      <p className="font-sans text-xs text-gold-100 font-medium mt-1">
                        Previa Reserva de Cita
                      </p>
                      <p className="font-sans text-[11px] text-[#B88E2F] font-bold">
                        WhatsApp 100% Personalizado
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* INTEGRATED INTERACTIVE MAP PREVIEW */}
              <div className="relative rounded-xl overflow-hidden border border-gold-500/15 h-64 sm:h-80 bg-[#16130D]">
                <iframe 
                  src="https://maps.google.com/maps?q=DIVAS%20Est%C3%A9tica%20Integral%20AQP,%20Rep%C3%BAblica%20de%20Chile%20102,%20Arequipa&t=&z=17&ie=UTF8&iwloc=&output=embed"
                  className="absolute inset-0 w-full h-full border-0 brightness-90 grayscale-[15%] contrast-110" 
                  allowFullScreen={true}
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Ubicación oficial de DIVAS Estética Integral AQP en Arequipa"
                />
              </div>

              {/* BUTTON TO OPEN MAPS DIRECTLY */}
              <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="font-sans text-[11px] text-gold-300/50 italic text-center sm:text-left">
                  * Estamos ubicados estratégicamente frente a la Urb. La Negrita.
                </p>
                <motion.a
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href="https://www.google.com/maps/place/DIVAS+Est%C3%A9tica+Integral+AQP/@-16.4013447,-71.522253,17z/data=!3m1!4b1!4m6!3m5!1s0x91424b10c5efe4df:0x2d34d130d7c7d54d!8m2!3d-16.4013499!4d-71.5196781!16s%2Fg%2F11xv28qyv3?entry=ttu&g_ep=EgoyMDI2MDYxMy4wIKXMDSoASAFQAw%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#120F0C] hover:bg-[#1C1713] border border-[#B88E2F]/35 text-gold-200 font-sans text-[10px] font-semibold tracking-wider uppercase px-5 py-3 rounded-lg transition-colors cursor-pointer text-center"
                >
                  <MapPin className="h-4 w-4 text-[#B88E2F]" />
                  <span>ABRIR EN GOOGLE MAPS</span>
                </motion.a>
              </div>

            </div>

            {/* BUTTON RESERVATION PORTAL ACCESSIBILITY */}
            <div className="p-1 rounded-2xl bg-gradient-to-r from-[#D4AF37] via-[#B88E2F] to-[#AA7C11] overflow-hidden shadow-2xl shadow-gold-500/10">
              <div className="rounded-[14px] bg-[#0A0705] p-6 text-center space-y-4">
                <p className="font-serif text-lg text-gold-100 font-medium uppercase tracking-wide">
                  ¿Lista para Separar tu Espacio de Belleza?
                </p>
                <p className="font-sans text-xs text-gold-300/60 leading-relaxed max-w-lg mx-auto">
                  Escríbenos directamente al WhatsApp oficial y nuestro equipo te agendará en el horario de tu preferencia con un mensaje ultra-veloz.
                </p>
                
                <div className="inline-flex justify-center">
                  <motion.button
                    whileHover={{ scale: 1.02, filter: 'brightness(1.1)' }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => redirectToWhatsApp()}
                    className="cursor-pointer font-sans text-[11px] uppercase font-extrabold tracking-[0.25em] text-[#050403] bg-gradient-to-r from-[#D4AF37] via-[#B88E2F] to-[#AA7C11] py-3.5 px-10 rounded-xl transition-all shadow-md flex items-center justify-center gap-2.5 mx-auto"
                  >
                    <span>AGENDAR DIRECTO POR WHATSAPP</span>
                    <ArrowRight className="h-4 w-4 text-[#050403]" />
                  </motion.button>
                </div>
              </div>
            </div>

          </motion.div>

        </div>

      </div>
    </motion.div>
  );
}

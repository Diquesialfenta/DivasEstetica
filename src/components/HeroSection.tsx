import { motion } from 'motion/react';
import { Sparkles, ArrowRight } from 'lucide-react';

interface HeroSectionProps {
  onOpenBooking: () => void;
  onExploreServices: () => void;
}

export default function HeroSection({ onOpenBooking, onExploreServices }: HeroSectionProps) {
  return (
    <div className="relative min-h-screen flex items-center pt-24 pb-32 overflow-hidden">

      {/* Desktop background image - full quality */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none hidden md:block"
        style={{
          backgroundImage: 'url("https://cdn.builder.io/api/v1/image/assets%2F16c6daff8be244e582d1970211723c2d%2F25ac610018d5477c989b0a5f3348289d?format=webp&width=2400&height=3600&quality=100")',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />

      {/* Mobile background image - optimized for phone */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none block md:hidden"
        style={{
          backgroundImage: 'url("https://cdn.builder.io/api/v1/image/assets%2F16c6daff8be244e582d1970211723c2d%2F54efe6dc42454964b5f4e4f0a81de850?format=webp&width=1200&height=1800&quality=100")',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />
      
      {/* Subtle luxury vignette to simulate deep gold ambient glow */}
      <div className="absolute inset-0 bg-radial-gradient(circle at 50% 50%, rgba(184, 142, 47, 0.08) 0%, rgba(5, 4, 3, 1) 100%) pointer-events-none" />

      {/* Subtle background dust particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
        <motion.div 
          animate={{ 
            y: [-15, 15, -15], 
            opacity: [0.05, 0.15, 0.05] 
          }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gold-400/5 rounded-full blur-3xl" 
        />
      </div>

      {/* LEFT-ALIGNED INTRODUCTORY CONTENT */}
      <div className="relative mr-auto max-w-4xl px-6 sm:px-12 lg:px-20 w-full z-10 text-left">
        <div className="space-y-8">
          
          {/* Title block left-aligned and premium */}
          <div className="space-y-3">
            <motion.span
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="block font-serif text-gold-200 text-base sm:text-lg lg:text-xl tracking-[0.5em] uppercase font-light leading-none"
            >
              ESTÉTICA INTEGRAL
            </motion.span>
            
            <h1>
              <motion.span 
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.0, delay: 0.15 }}
                className="block font-serif text-5xl xs:text-6xl sm:text-8xl lg:text-9xl tracking-[0.12em] font-bold text-gold-gradient select-none uppercase leading-none drop-shadow-2xl py-2"
              >
                DIVAS
              </motion.span>
            </h1>
          </div>

          {/* Luxurious gold separator divider starting from left */}
          <motion.div 
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="relative py-2 max-w-md origin-left"
          >
            <div className="h-[1px] w-full bg-gradient-to-r from-gold-400/80 via-gold-500/20 to-transparent opacity-80" />
            <div className="absolute top-1/2 left-0 -translate-y-1/2 flex items-center justify-start">
              <div className="h-2 w-2 rounded-full bg-gold-100 shadow-[0_0_12px_#D4AF37] border border-white/50" />
            </div>
          </motion.div>

          {/* Slogans and description text left-aligned */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="space-y-4 max-w-xl"
          >
            <h2 className="font-serif text-gold-200 text-sm sm:text-base tracking-[0.45em] uppercase font-light leading-relaxed">
              SIÉNTETE BIEN, SIÉNTETE TÚ
            </h2>
            <p className="font-sans text-xs sm:text-sm text-gold-100/90 leading-relaxed font-light bg-black/40 px-4 py-3 rounded-sm">
              Nuestros tratamientos de vanguardia médica combinados con un ambiente de relajación idílico te guiarán a liberar tu luz interior.
            </p>
          </motion.div>

          {/* Dual luxury CTAs left-aligned */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center justify-start gap-4 pt-4"
          >
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onExploreServices}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 cursor-pointer border border-gold-400/40 bg-black/60 font-sans text-[10px] uppercase font-bold tracking-[0.25em] px-8 py-4 rounded-sm transition-all duration-300 hover:bg-gold-500/10 text-left"
            >
              <span className="text-gold-200">CONOCE NUESTROS SERVICIOS</span>
              <ArrowRight className="h-3.5 w-3.5 text-gold-400 shrink-0" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onOpenBooking}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 cursor-pointer bg-gradient-to-r from-[#D4AF37] via-[#B88E2F] to-[#AA7C11] text-[#050403] font-sans text-[10px] uppercase font-extrabold tracking-[0.25em] px-8 py-4 rounded-sm transition-all duration-300 shadow-xl shadow-gold-500/15 hover:brightness-110"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#050403] shrink-0" />
              <span>RESERVAR UNA CITA</span>
            </motion.button>
          </motion.div>

        </div>
      </div>

      {/* 2. SPECULAR GOLD SWOOPING WAVE BOTTOM BELT */}
      <div className="absolute bottom-0 inset-x-0 w-full z-20 pointer-events-none select-none">
        <svg 
          className="w-full h-20 sm:h-28 lg:h-36 text-gold-400 relative translate-y-3 filter drop-shadow-[0_-8px_20px_rgba(0,0,0,0.65)]"
          viewBox="0 0 1440 220" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path 
            d="M0 150 C300 180 620 90 1060 170 C1240 205 1370 195 1440 170 L1440 220 L0 220 Z" 
            fill="#030201" 
            opacity="0.9" 
          />
          <path 
            d="M0 175 C240 215 540 115 960 185 C1200 225 1360 185 1440 155 L1440 220 L0 220 Z" 
            fill="url(#premiumGoldWave)" 
          />
          <path 
            d="M0 175 C240 215 540 115 960 185 C1200 225 1360 185 1440 155" 
            stroke="url(#outlineBrightHighlight)" 
            strokeWidth="2" 
            opacity="0.95" 
          />
          <defs>
            <linearGradient id="premiumGoldWave" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1E1405" />
              <stop offset="30%" stopColor="#4F3610" />
              <stop offset="60%" stopColor="#B38D3B" />
              <stop offset="85%" stopColor="#FCDE90" />
              <stop offset="100%" stopColor="#704B10" />
            </linearGradient>
            <linearGradient id="outlineBrightHighlight" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#C9A458" />
              <stop offset="45%" stopColor="#FFF2D6" />
              <stop offset="85%" stopColor="#E5C384" />
              <stop offset="100%" stopColor="#9C7420" />
            </linearGradient>
          </defs>
        </svg>
      </div>

    </div>
  );
}

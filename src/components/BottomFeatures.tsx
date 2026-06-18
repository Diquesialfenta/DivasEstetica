import { motion } from 'motion/react';
import { Users, Sparkles, Film, Phone } from 'lucide-react';

interface BottomFeaturesProps {
  setActiveTab: (tab: string) => void;
}

export default function BottomFeatures({ setActiveTab }: BottomFeaturesProps) {
  const items = [
    {
      id: 'sobre-nosotros',
      title: 'NOSOTROS',
      subtitle: 'CONOCE NUESTRO EQUIPO',
      tabId: 'sobre-nosotros',
      Icon: Users
    },
    {
      id: 'servicios',
      title: 'SERVICIOS',
      subtitle: 'NUESTROS TRATAMIENTOS',
      tabId: 'servicios',
      Icon: Sparkles
    },
    {
      id: 'galeria',
      title: 'GALERÍA',
      subtitle: 'VIDEOS Y RESEÑAS',
      tabId: 'galeria',
      Icon: Film
    },
    {
      id: 'contacto',
      title: 'CONTACTO',
      subtitle: 'ESCRÍBENOS AHORA',
      tabId: 'contacto',
      Icon: Phone
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <div
      className="relative z-30 py-8 sm:py-12 border-t border-gold-500/10 bg-cover bg-center"
      style={{
        backgroundImage: 'url("https://cdn.builder.io/api/v1/image/assets%2F16c6daff8be244e582d1970211723c2d%2F76cd1cdf6b6c4d29ab24a295a0e8dbbd?format=webp&width=1920&height=1200")'
      }}
    >
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5"
        >

          {items.map((item) => {
            const Icon = item.Icon;
            return (
              <motion.button
                key={item.id}
                variants={itemVariants}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab(item.tabId)}
                className="w-full group relative select-none cursor-pointer"
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 rounded-xl sm:rounded-2xl bg-gradient-to-br from-gold-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Border Glow */}
                <div className="absolute inset-0 rounded-xl sm:rounded-2xl bg-gradient-to-r from-gold-500/20 via-transparent to-gold-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm" />

                {/* Main Card Container */}
                <div className="relative flex flex-col items-center sm:items-start justify-start gap-3 sm:gap-4 text-center sm:text-left p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-gold-500/15 group-hover:border-gold-400/40 bg-black/40 group-hover:bg-black/60 transition-all duration-300 backdrop-blur-sm h-full">

                  {/* Icon Container */}
                  <div
                    className="flex-shrink-0 flex items-center justify-center p-2.5 sm:p-3 rounded-lg border border-gold-300/15 group-hover:border-gold-300/40 transition-all duration-300 bg-cover bg-center sm:bg-none sm:bg-gold-400/10 sm:group-hover:bg-gold-400/20"
                    style={{
                      backgroundImage: 'url("https://cdn.builder.io/api/v1/image/assets%2F16c6daff8be244e582d1970211723c2d%2F76cd1cdf6b6c4d29ab24a295a0e8dbbd?format=webp&width=200&height=200")'
                    }}
                  >
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6 text-gold-400 group-hover:text-gold-300 transition-colors duration-300 drop-shadow-lg" />
                  </div>

                  {/* Text Content */}
                  <div className="flex-1 flex flex-col justify-start gap-1">
                    <h3 className="font-serif text-xs sm:text-sm font-semibold tracking-wider text-gold-200 group-hover:text-gold-100 uppercase leading-tight transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="font-sans text-[8px] sm:text-xs text-gold-300/60 group-hover:text-gold-300/80 font-medium tracking-widest uppercase leading-tight transition-colors duration-300">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              </motion.button>
            );
          })}

        </motion.div>
      </div>
    </div>
  );
}

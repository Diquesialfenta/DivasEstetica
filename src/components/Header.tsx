import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Menu, X } from 'lucide-react';

interface HeaderProps {
  onOpenBooking: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Header({ onOpenBooking, activeTab, setActiveTab }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'INICIO', id: 'inicio' },
    { name: 'SOBRE NOSOTROS', id: 'sobre-nosotros' },
    { name: 'SERVICIOS', id: 'servicios' },
    { name: 'GALERÍA', id: 'galeria' },
    { name: 'CONTACTO', id: 'contacto' },
  ];

  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="absolute top-0 inset-x-0 z-40 bg-gradient-to-b from-black/90 to-transparent">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5">
        <div className="flex items-center justify-between gap-4">
          
          {/* LOGO (DIVAS ESTÉTICA INTEGRAL) */}
          <div
            onClick={() => handleNavClick('inicio')}
            className="flex items-center gap-2 select-none shrink-0 cursor-pointer"
          >
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2F16c6daff8be244e582d1970211723c2d%2F3b72bd6cf61f429e88aea77a5794457f?format=webp&width=120&height=120"
              alt="DIVAS Logo"
              className="h-12 w-12 rounded-full object-cover border border-gold-400/40 shadow-lg shadow-gold-500/20 hover:shadow-gold-500/40 transition-all"
            />
          </div>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8 grow justify-center">
            {navLinks.map((link) => {
              const isActive = activeTab === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`relative font-sans text-[10px] lg:text-[11px] font-semibold tracking-widest uppercase transition-all duration-300 select-none pb-1.5 cursor-pointer ${
                    isActive ? 'text-gold-200' : 'text-gold-100/60 hover:text-gold-100'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeUnderline"
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-gold-400/80 to-transparent"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* ACTIONS & HAMBURGER FOR MOBILE */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* ACTION BUTTON -> RESERVA TU CITA */}
            <motion.button
              whileHover={{ scale: 1.02, boxShadow: '0 0 15px rgba(184, 142, 47, 0.25)' }}
              whileTap={{ scale: 0.98 }}
              onClick={onOpenBooking}
              className="flex items-center gap-1.5 sm:gap-2 cursor-pointer border border-[#C9A458]/40 bg-black/40 hover:bg-[#B88E2F]/10 text-gold-200 hover:text-gold-100 font-sans text-[8px] sm:text-[10px] uppercase font-semibold tracking-widest px-2.5 py-1.5 sm:px-5 sm:py-2.5 rounded-md transition-all duration-300"
            >
              <Calendar className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-[#C9A458] shrink-0" />
              <span>RESERVAR</span>
            </motion.button>

            {/* MOBILE HAMBURGER BUTTON */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden flex items-center justify-center p-2 rounded-md border border-gold-400/20 bg-black/50 text-gold-200 hover:bg-gold-500/10 hover:text-gold-100 transition-colors cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
            </button>
          </div>

        </div>
      </div>

      {/* MOBILE NAV OVERLAY */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-30 bg-black md:hidden"
            />

            {/* Menu Body */}
            <motion.div
              initial={{ opacity: 0, y: -20, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -20, height: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="absolute top-full left-0 right-0 z-40 bg-[#0A0806] border-b border-gold-500/10 md:hidden overflow-hidden shadow-2xl"
            >
              <nav className="flex flex-col px-6 py-6 space-y-4">
                {navLinks.map((link) => {
                  const isActive = activeTab === link.id;
                  return (
                    <button
                      key={link.id}
                      onClick={() => handleNavClick(link.id)}
                      className={`w-full text-left font-serif text-sm font-medium tracking-[0.15em] uppercase py-3 border-b border-gold-500/5 transition-all duration-200 cursor-pointer ${
                        isActive ? 'text-gold-200 pl-2 font-bold' : 'text-gold-100/60 hover:text-gold-100'
                      }`}
                    >
                      {link.name}
                    </button>
                  );
                })}
                
                <div className="pt-2">
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenBooking();
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#D4AF37] via-[#B88E2F] to-[#AA7C11] text-[#050403] font-sans text-[10px] uppercase font-bold tracking-widest py-3.5 rounded transition-all cursor-pointer"
                  >
                    <Calendar className="h-3.5 w-3.5 text-[#050403]" />
                    <span>RESERVAR CITA EXCLUSIVA</span>
                  </button>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

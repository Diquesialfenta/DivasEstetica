/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import BottomFeatures from './components/BottomFeatures';
import FeatureDrawer from './components/FeatureDrawer';
import AboutUsPage from './components/AboutUsPage';
import ServicesPage from './components/ServicesPage';
import ContactPage from './components/ContactPage';
import GalleryPage from './components/GalleryPage';
import { Sparkles, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { redirectToWhatsApp } from './utils/whatsapp';

export default function App() {
  const [activeTab, setActiveTab] = useState('inicio');
  const [activeFeatureId, setActiveFeatureId] = useState<'expert' | 'product' | 'treatment' | 'result' | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleOpenBookingWithService = (serviceName?: string) => {
    redirectToWhatsApp(serviceName);
  };

  return (
    <div className="min-h-screen font-sans bg-[#0A0806] text-gold-100 flex flex-col justify-between selection:bg-gold-500/30 selection:text-gold-100 antialiased overflow-x-hidden">
      
      {/* HEADER NAVBAR */}
      <Header 
        onOpenBooking={() => handleOpenBookingWithService()} 
        activeTab={activeTab} 
        setActiveTab={(tab) => {
          setActiveTab(tab);
        }} 
      />

      {/* DYNAMIC SCREEN CONTENT WITH HIGH PROFILE TRANSITIONS */}
      <AnimatePresence mode="wait">
        {activeTab === 'sobre-nosotros' ? (
          <div key="about-us-view" className="flex-grow">
            <AboutUsPage 
              onBack={() => setActiveTab('inicio')} 
              onOpenBooking={() => handleOpenBookingWithService()} 
            />
          </div>
        ) : activeTab === 'servicios' ? (
          <div key="servicios-view" className="flex-grow">
            <ServicesPage 
              onBack={() => setActiveTab('inicio')} 
              onOpenBooking={() => handleOpenBookingWithService()} 
              onOpenBookingWithService={(serviceName) => handleOpenBookingWithService(serviceName)}
            />
          </div>
        ) : activeTab === 'galeria' ? (
          <div key="galeria-view" className="flex-grow">
            <GalleryPage 
              onBack={() => setActiveTab('inicio')} 
              onOpenBooking={() => handleOpenBookingWithService()} 
            />
          </div>
        ) : activeTab === 'contacto' ? (
          <div key="contacto-view" className="flex-grow">
            <ContactPage 
              onBack={() => setActiveTab('inicio')} 
              onOpenBooking={() => handleOpenBookingWithService()} 
            />
          </div>
        ) : (
          <motion.div 
            key="home-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="flex-grow flex flex-col justify-between"
          >
            {/* MAIN HERO LANDING GRID */}
            <main className="flex-grow">
              <HeroSection 
                onOpenBooking={() => handleOpenBookingWithService()} 
                onExploreServices={() => setActiveTab('servicios')}
              />
            </main>

            {/* FOUR PILLARS INTERACTIVE BOTTOM RIBBON */}
            <BottomFeatures setActiveTab={setActiveTab} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* CORE 4 PILLARS SIDE PANEL DRAWER */}
      <FeatureDrawer 
        isOpen={drawerOpen} 
        onClose={() => setDrawerOpen(false)} 
        featureId={activeFeatureId}
        onOpenBooking={(serviceName) => handleOpenBookingWithService(serviceName)}
      />

    </div>
  );
}

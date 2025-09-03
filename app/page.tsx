'use client'

import React from 'react';
import { motion } from 'framer-motion';
import { Header } from '../src/components/Header';
import { AboutSection } from '../src/components/AboutSection';
import { GallerySection } from '../src/components/GallerySection';
import { ContactSection } from '../src/components/ContactSection';
import LightRays from '../src/components/LightRays';

export default function HomePage() {
  return (
    <div className="bg-white w-full min-h-screen">
      <Header />
      <main className="w-full relative">
        <AboutSection />
        
        {/* Gallery section with light rays background */}
        <div className="relative bg-black">
          {/* Light rays background */}
          <div className="absolute inset-0 w-full h-full">
            <LightRays
              raysOrigin="top-center"
              raysColor="#FF9B00"
              raysSpeed={1.2}
              lightSpread={0.8}
              rayLength={3.5}
              followMouse={true}
              mouseInfluence={0.10}
              noiseAmount={0.12}
              distortion={0.02}
              fadeDistance={2.2}
              saturation={2.2}
            />
          </div>
          
          {/* Gallery content */}
          <div className="relative z-10">
            <GallerySection />
          </div>
        </div>
        
        {/* Contact section without background */}
        <ContactSection />
      </main>
    </div>
  );
}
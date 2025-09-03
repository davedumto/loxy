'use client'

import React, { memo } from 'react';
import { motion } from 'framer-motion';
export const AboutSection = () => {
  return <section id="about" className="relative h-screen flex items-center justify-center bg-cover bg-center text-white" style={{
    backgroundImage: "url('https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80')"
  }}>
      <div className="absolute inset-0 bg-black bg-opacity-60"></div>
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="max-w-2xl mx-auto text-center">
          <motion.h1 className="text-4xl md:text-6xl font-bold mb-6" initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8
        }} viewport={{
          once: true
        }}>
            Capturing Life's Moments
          </motion.h1>
          <motion.div className="w-20 h-1 bg-white mx-auto mb-8" initial={{
          width: 0
        }} whileInView={{
          width: 80
        }} transition={{
          duration: 0.8,
          delay: 0.4
        }} viewport={{
          once: true
        }}></motion.div>
          <motion.p className="text-lg md:text-xl mb-8 leading-relaxed" initial={{
          opacity: 0
        }} whileInView={{
          opacity: 1
        }} transition={{
          duration: 0.8,
          delay: 0.6
        }} viewport={{
          once: true
        }}>
            I'm a passionate photographer dedicated to capturing the essence of
            life's most beautiful moments. With an eye for detail and a heart
            full of creativity, I transform ordinary scenes into extraordinary
            memories.
          </motion.p>
          <motion.a href="#gallery" className="inline-block px-8 py-3 border-2 border-white text-white hover:bg-white hover:text-black transition-all duration-300" initial={{
          opacity: 0
        }} whileInView={{
          opacity: 1
        }} transition={{
          duration: 0.8,
          delay: 0.8
        }} viewport={{
          once: true
        }}>
            View My Work
          </motion.a>
        </div>
      </div>
    </section>;
};
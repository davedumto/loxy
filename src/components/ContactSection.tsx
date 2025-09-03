'use client'

import React from 'react';
import { motion } from 'framer-motion';
import { PhoneIcon, MailIcon, InstagramIcon } from 'lucide-react';

export const ContactSection = () => {
  return (
    <section id="contact" className="py-20 bg-black">
      <div className="container mx-auto px-4 md:px-8 max-w-4xl text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.5 }} 
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-16 text-white">
            Contact me
          </h2>
          
          <div className="flex  md:flex-row justify-center items-center gap-8 md:gap-16">
            <motion.a
              href="mailto:contact@lvphotography.com"
              className="flex flex-col items-center justify-center space-y-2 text-lg md:text-xl text-gray-300 hover:text-white transition-colors duration-300"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
            >
              <MailIcon className="w-8 h-8 md:w-10 md:h-10" />
              <span>Gmail</span>
            </motion.a>

            <motion.a
              href="https://instagram.com/lv_photography"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center space-y-2 text-lg md:text-xl text-gray-300 hover:text-white transition-colors duration-300"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
            >
              <InstagramIcon className="w-8 h-8 md:w-10 md:h-10" />
              <span>Instagram</span>
            </motion.a>

            <motion.a
              href="tel:+15551234567"
              className="flex flex-col items-center justify-center space-y-2 text-lg md:text-xl text-gray-300 hover:text-white transition-colors duration-300"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
            >
              <PhoneIcon className="w-8 h-8 md:w-10 md:h-10" />
              <span>Phone</span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
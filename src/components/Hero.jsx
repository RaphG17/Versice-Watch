import React from 'react';
import { motion } from 'framer-motion';

const HeroOverlay = ({ title, subtitle, align }) => {
  return (
    <section style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: align === 'left' ? 'flex-start' : (align === 'right' ? 'flex-end' : 'center'), padding: '0 10vw', position: 'relative', zIndex: 10 }}>
      <motion.div
        initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        viewport={{ once: false, amount: 0.5 }}
        style={{ maxWidth: '600px', textAlign: align === 'center' ? 'center' : (align === 'right' ? 'right' : 'left') }}
      >
        <h2 style={{ fontSize: 'clamp(3rem, 6vw, 6rem)', fontWeight: 600, letterSpacing: '-0.02em', marginBottom: '1rem', lineHeight: 1.1, color: '#ffffff', textShadow: '0 4px 20px rgba(0,0,0,0.8), 0 0 50px rgba(0,0,0,0.9)' }}>
          {title}
        </h2>
        <p style={{ fontSize: '1.4rem', color: '#f0f0f5', lineHeight: 1.5, textShadow: '0 2px 12px rgba(0,0,0,0.9)' }}>
          {subtitle}
        </p>
      </motion.div>
    </section>
  );
};

const Hero = () => {
  return (
    <div style={{ position: 'relative', zIndex: 10 }}>
      {/* Brand Name */ }
      <div style={{ position: 'absolute', top: '3rem', left: '4vw', zIndex: 50 }}>
        <h1 style={{ color: '#ffffff', fontSize: '1.2rem', fontWeight: 600, letterSpacing: '4px', textTransform: 'uppercase', margin: 0, textShadow: '0 2px 10px rgba(0,0,0,0.9)' }}>
          Versace
        </h1>
      </div>

      <HeroOverlay 
        title="Fluid motion." 
        subtitle="Scroll through time and space. Every frame responds instantly to your touch." 
        align="left" 
      />
      <HeroOverlay 
        title="Precision crafted." 
        subtitle="Rendered natively at 60 frames per second. The intersection of art and engineering." 
        align="right" 
      />
      <HeroOverlay 
        title="Simply brilliant." 
        subtitle="The power of absolute focus." 
        align="center" 
      />
    </div>
  );
};

export default Hero;

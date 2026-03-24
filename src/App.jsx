import React from 'react';
import Hero from './components/Hero';
import Details from './components/Details';
import BackgroundCanvas from './components/BackgroundCanvas';
import { motion, useScroll, useSpring } from 'framer-motion';
import './index.css';

const FeatureScroll = ({ text, subtitle, align }) => {
  return (
    <section style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: align === 'left' ? 'flex-start' : 'flex-end', padding: '0 10vw', position: 'relative', zIndex: 10 }}>
      <motion.div
        initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        viewport={{ once: false, amount: 0.5 }}
        style={{ maxWidth: '60vw', textAlign: align }}
      >
        <h2 style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', fontWeight: 600, letterSpacing: '-0.03em', color: '#ffffff', textShadow: '0 4px 20px rgba(0,0,0,0.8), 0 0 50px rgba(0,0,0,0.8)' }}>
          {text}
        </h2>
        {subtitle && (
          <p style={{ fontSize: '1.4rem', color: '#f0f0f5', marginTop: '1.5rem', lineHeight: 1.5, textShadow: '0 2px 12px rgba(0,0,0,0.9)' }}>
            {subtitle}
          </p>
        )}
      </motion.div>
    </section>
  );
};

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div style={{ backgroundColor: 'transparent' }}>
      {/* The full-screen globally tracked canvas */}
      <BackgroundCanvas />
      
      <motion.div
        style={{
          scaleX,
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '2px',
          background: 'rgba(255, 255, 255, 0.2)',
          transformOrigin: '0%',
          zIndex: 100
        }}
      />
      
      <Hero />

      <div>
        <FeatureScroll 
          text="It feels like magic." 
          subtitle="An experience so refined, you'll forget you're looking at a screen."
          align="left" 
        />
        <FeatureScroll 
          text="Because it's built differently." 
          subtitle="From the materials to the mechanics, every piece is obsessed over."
          align="right" 
        />
        <FeatureScroll 
          text="A seamless flow from top to bottom." 
          subtitle="Explore the unmatched craftsmanship that defines our legacy."
          align="left" 
        />
      </div>
      
      <div style={{ position: 'relative', zIndex: 10 }}>
        <Details />
      </div>
      
      <footer style={{ padding: '4rem 0', textAlign: 'center', position: 'relative', zIndex: 10, backgroundColor: '#000', borderTop: '1px solid #1a1a1a' }}>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: 500 }}>© 2026 Designed with Precision.</p>
      </footer>
    </div>
  );
}

export default App;

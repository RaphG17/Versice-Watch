import React from 'react';
import { motion } from 'framer-motion';

const Details = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, filter: 'blur(5px)' },
    visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section className="section" style={{ backgroundColor: 'transparent', padding: '8rem 0' }}>
      <div className="container" style={{ width: '100%', maxWidth: '800px', textAlign: 'center' }}>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          variants={containerVariants}
        >
          <motion.h2 
            variants={itemVariants}
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 600, marginBottom: '2rem', letterSpacing: '-0.03em' }}
          >
            Meticulously detailed.
          </motion.h2>
          
          <motion.p 
            variants={itemVariants}
            style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '5rem', lineHeight: 1.5, fontWeight: 400 }}
          >
            Every pixel is considered. Every animation is crafted. The result is an experience that feels simultaneously invisible and incredibly powerful. Wait until you see the value it brings.
          </motion.p>

          <motion.div 
            variants={itemVariants}
            style={{
              background: 'linear-gradient(180deg, #111111 0%, #050505 100%)',
              padding: '4rem 2rem',
              borderRadius: '2rem',
              border: '1px solid #222',
              boxShadow: '0 20px 40px rgba(0,0,0,0.8)'
            }}
          >
            <motion.h3 
              variants={itemVariants}
              style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', textTransform: 'uppercase', letterSpacing: '3px', fontWeight: 600 }}
            >
              The Pro Tier
            </motion.h3>
            <motion.div 
              variants={itemVariants}
              style={{ fontSize: '5.5rem', fontWeight: 700, marginBottom: '1.5rem', display: 'flex', justifyContent: 'center', alignItems: 'flex-start', letterSpacing: '-0.04em' }}
            >
              <span style={{ fontSize: '2.5rem', marginTop: '0.8rem', marginRight: '0.2rem', color: 'var(--text-secondary)' }}>$</span>
              99
              <span style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', fontWeight: 500, alignSelf: 'flex-end', marginBottom: '1rem', marginLeft: '0.5rem' }}>/mo</span>
            </motion.div>
            <motion.p 
              variants={itemVariants}
              style={{ color: '#a1a1a6', fontSize: '1.1rem', maxWidth: '400px', margin: '0 auto', lineHeight: 1.4 }}
            >
              Everything you need. Nothing you don't. Perfectly balanced for the professionals.
            </motion.p>
            <motion.button
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                marginTop: '2.5rem',
                padding: '1.2rem 3rem',
                borderRadius: '3rem',
                backgroundColor: '#f5f5f7',
                color: '#000',
                fontSize: '1rem',
                fontWeight: 600,
                border: 'none',
                cursor: 'pointer',
                fontFamily: 'inherit',
                letterSpacing: '0.5px'
              }}
            >
              Contact Dealer
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Details;

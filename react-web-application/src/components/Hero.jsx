import React from 'react';
import { motion } from 'framer-motion';
import Button from './ui/Button';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-inner">
        <motion.div className="hero-card" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <h1 className="hero-title">Deep focus.
            <br />
            <span className="gradient-text">Zero noise.</span>
          </h1>

          <p className="hero-sub">A workspace tuned for IT & AI teams — minimal UI, powerful integrations, and lightning fast workflows.</p>

          <div className="cta-row">
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
              <Button size="lg">Start 14-day free trial</Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
              <Button variant="outline" size="lg">Watch 2-min demo</Button>
            </motion.div>
          </div>

          <p className="hero-note">No credit card required • 4.9/5 • Trusted by AI teams</p>
        </motion.div>
      </div>
    </section>
  );
}

import React from 'react';
import { motion } from 'framer-motion';

const TESTIMONIALS = [
  { id: 1, name: 'Ava L., ML Engineer', text: 'The integrations with our model registry and observability stack saved us hours every week.' },
  { id: 2, name: 'Marcus W., SRE', text: 'Lightweight, secure, and surprisingly powerful for debugging production models.' },
  { id: 3, name: 'Lina P., Data Scientist', text: 'Experiment tracking + reproducible runs made onboarding my team painless.' },
];

const itemVariants = {
  hidden: { opacity: 0, x: -10 },
  show: (i = 1) => ({ opacity: 1, x: 0, transition: { delay: i * 0.12 } }),
};

export default function Testimonials() {
  return (
    <section id="testimonials" className="section testimonials">
      <div className="container">
        <h2 className="section-title">What people say</h2>
        <div className="testimonials-grid">
          {TESTIMONIALS.map((t, i) => (
            <motion.blockquote key={t.id} custom={i} initial="hidden" whileInView="show" viewport={{ once: true }} variants={itemVariants} className="testimonial">
              <p className="testimonial-text">“{t.text}”</p>
              <footer className="testimonial-author">— {t.name}</footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

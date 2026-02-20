import React from 'react';
import Card from './ui/Card';
import { motion } from 'framer-motion';

const cardVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: (i) => {
    return { opacity: 1, y: 0, transition: { delay: (i + 1) * 0.12, ease: 'easeOut' } };
  },
};

export default function Features() {
  const items = [
    { title: 'Minimal UI', body: 'A clean interface that reduces visual noise and helps you concentrate on solving complex IT problems and tuning ML models.' },
    { title: 'Integrations', body: 'Connect model registries, data stores, and observability tools with one click.' },
    { title: 'Team workflows', body: 'Collaborate on experiments, share runs, and ship reproducible ML safely.' },
  ];

  return (
    <section id="features" className="section features">
      <div className="container features-grid">
        {items.map((it, idx) => (
          <motion.div key={it.title} custom={idx} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={cardVariants} className="fade-up">
            <Card title={it.title}>{it.body}</Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

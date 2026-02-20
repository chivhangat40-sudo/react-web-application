import React from 'react';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <motion.h2 initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="section-title">Calm, minimal, and AI-first</motion.h2>

        <p className="lead">FocusAI is crafted for engineers and AI teams. Integrate your models, pipelines, and observability into a single distraction-free workspace that helps you ship better ML and infrastructure faster.</p>
      </div>
    </section>
  );
}

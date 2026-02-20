import React from 'react';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-20">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <motion.h2 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-3xl font-bold">
          Calm, minimal, and distraction-free
        </motion.h2>

        <p className="mt-6 text-gray-600">
          Focus is built for people who need a clear, quiet place to do their best work. It removes clutter and keeps
          the essentials front-and-center so you can get things done.
        </p>
      </div>
    </section>
  );
}

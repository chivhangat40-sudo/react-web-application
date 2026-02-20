import React from 'react';
import { motion } from 'framer-motion';

const TESTIMONIALS = [
  { id: 1, name: 'Ava L.', text: 'I doubled my productive hours — this app keeps me focused.' },
  { id: 2, name: 'Marcus W.', text: 'Beautiful, simple, and effective. Love it.' },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20">
      <div className="mx-auto max-w-4xl px-6">
        <h2 className="text-2xl font-bold text-center">What people say</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {TESTIMONIALS.map(t => (
            <motion.blockquote key={t.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-6 rounded-lg shadow-sm">
              <p className="text-gray-700">“{t.text}”</p>
              <footer className="mt-4 text-sm text-gray-500">— {t.name}</footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

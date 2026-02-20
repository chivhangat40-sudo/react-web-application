import React from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/Button';

export default function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-24 md:pt-48 md:pb-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-gray-900">
            Deep focus.
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Zero noise.
            </span>
          </h1>

          <p className="mt-8 text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto">
            The minimalist workspace that helps you get into flow — and stay there.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-5 justify-center">
            <Button size="lg">Start 14-day free trial</Button>
            <Button variant="outline" size="lg">Watch 2-min demo</Button>
          </div>

          <p className="mt-6 text-sm text-gray-500">
            No credit card required • 4.9/5 from 2,400+ reviews
          </p>
        </motion.div>
      </div>
    </section>
  );
}

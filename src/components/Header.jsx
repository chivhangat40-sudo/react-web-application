import React from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/Button';

export default function Header({ isScrolled = false }) {
  return (
    <motion.header
      initial={false}
      animate={{ backgroundColor: isScrolled ? 'rgba(255,255,255,0.95)' : 'transparent' }}
      className="fixed w-full z-30 top-0 left-0"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#home" className="text-xl font-bold text-gray-900">Focus</a>

          <nav className="hidden md:flex gap-6 text-gray-700">
            <a href="#home" className="hover:underline">Home</a>
            <a href="#about" className="hover:underline">About</a>
            <a href="#features" className="hover:underline">Features</a>
            <a href="#pricing" className="hover:underline">Pricing</a>
          </nav>

          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm">Sign in</Button>
            <Button size="sm">Get started</Button>
          </div>
        </div>
      </div>
    </motion.header>
  );
}

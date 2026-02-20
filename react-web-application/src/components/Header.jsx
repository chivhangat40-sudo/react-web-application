import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Button from './ui/Button';
import SignIn from './SignIn';

export default function Header({ isScrolled = false }) {
  const [showSignIn, setShowSignIn] = useState(false);

  return (
    <>
      <motion.header
        initial={false}
        animate={{ opacity: 1 }}
        className={`site-header ${isScrolled ? 'scrolled' : ''}`}
      >
        <div className="container header-inner">
          <a href="#home" className="brand">FocusAI</a>

          <nav className="site-nav">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
          </nav>

          <div className="header-cta">
            <button onClick={() => setShowSignIn(true)} className="btn ghost sm">Sign in</button>
            <Button size="sm">Get started</Button>
          </div>
        </div>
      </motion.header>

      <SignIn open={showSignIn} onClose={() => setShowSignIn(false)} />
    </>
  );
}

import React from 'react';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-left">
          <div className="footer-brand">FocusAI</div>
          <div className="footer-small">Built for teams — Security & performance first</div>
        </div>

        <div className="footer-center">
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#about">About</a>
        </div>

        <div className="footer-right">
          <div>© {new Date().getFullYear()} FocusAI</div>
          <div className="footer-credit">@Trevour C 2026</div>
        </div>
      </div>
    </footer>
  );
}

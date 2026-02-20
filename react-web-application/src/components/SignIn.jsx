import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function SignIn({ open = false, onClose = () => {} }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    onClose();
  };

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <motion.div className="modal" initial={{ scale: 0.98, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.18 }} onMouseDown={(e) => e.stopPropagation()}>
        <header className="modal-header">
          <h3>Sign in to FocusAI</h3>
          <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>
        </header>

        <form className="modal-body" onSubmit={handleSubmit}>
          <label className="field">
            <span className="field-label">Email</span>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="you@company.com" />
          </label>

          <label className="field">
            <span className="field-label">Password</span>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="••••••••" />
          </label>

          <div className="modal-actions">
            <button type="submit" className="btn primary md" disabled={loading}>{loading ? 'Signing in…' : 'Sign in'}</button>
            <button type="button" className="btn ghost md" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

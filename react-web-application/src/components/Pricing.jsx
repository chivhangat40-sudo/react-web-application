import React from 'react';
import Button from './ui/Button';

const PLANS = [
  { id: 1, name: 'Developer', price: '$0', desc: 'Personal projects and experiments' },
  { id: 2, name: 'Pro', price: '$15', desc: 'Powerful features for individual engineers' },
  { id: 3, name: 'Enterprise', price: 'Contact', desc: 'SAML, priority support, and team controls' },
];

export default function Pricing() {
  return (
    <section id="pricing" className="section pricing">
      <div className="container">
        <h2 className="section-title">Pricing</h2>
        <div className="pricing-grid">
          {PLANS.map(p => (
            <div key={p.id} className="plan">
              <h3 className="plan-name">{p.name}</h3>
              <p className="plan-price">{p.price}</p>
              <p className="plan-desc">{p.desc}</p>
              <div className="plan-cta"><Button size="md">Choose {p.name}</Button></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

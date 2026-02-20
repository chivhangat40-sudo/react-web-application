import React from 'react';
import { Button } from './ui/Button';

const PLANS = [
  { id: 1, name: 'Basic', price: '$0', desc: 'For personal use' },
  { id: 2, name: 'Pro', price: '$8', desc: 'For professionals' },
  { id: 3, name: 'Team', price: '$24', desc: 'For teams and collaboration' },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 bg-gray-50">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-3xl font-bold text-center">Pricing</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {PLANS.map(p => (
            <div key={p.id} className="bg-white rounded-lg p-6 shadow-sm text-center">
              <h3 className="text-xl font-semibold">{p.name}</h3>
              <p className="mt-4 text-3xl font-bold">{p.price}</p>
              <p className="mt-2 text-gray-600">{p.desc}</p>
              <div className="mt-6">
                <Button size="md">Choose {p.name}</Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

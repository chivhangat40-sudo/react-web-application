import React from 'react';
import { Card } from './ui/Card';

export default function Features() {
  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="mx-auto max-w-6xl px-6 grid gap-8 grid-cols-1 md:grid-cols-3">
        <Card title="Minimal UI">A clean interface that reduces visual noise and helps you concentrate.</Card>
        <Card title="Fast & Lightweight">Built to be quick to load and pleasant to use on any device.</Card>
        <Card title="Built for Flow">Features designed to get you into and keep you in the zone.</Card>
      </div>
    </section>
  );
}

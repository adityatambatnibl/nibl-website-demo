'use client';
import { useEffect } from 'react';
import { solutions } from '@/data/solutions';

// The Industries page was merged into Industrial Solutions. Old links are forwarded there.
const OLD_TO_NEW = {
  'cranes-conveyors': 'material-handling', gearbox: 'industrial-transmission', 'cement-mining': 'mining',
  process: 'paper-pulp', packaging: 'food-beverage', electrical: 'industrial-electrical',
  automation: 'factory-automation', power: 'power-generation',
};

export default function IndustriesRedirect() {
  useEffect(() => {
    const h = window.location.hash.slice(1);
    const slug = OLD_TO_NEW[h] || h;
    const known = solutions.some((s) => s.slug === slug);
    window.location.replace(known ? `/industrial-solutions/${slug}/` : '/industrial-solutions/');
  }, []);
  return (
    <section className="page-top"><div className="wrap">
      <p>This page has moved to <a href="/industrial-solutions/">Industrial Solutions</a>.</p>
    </div></section>
  );
}

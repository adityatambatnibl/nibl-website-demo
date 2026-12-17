'use client';

import { useEffect, useRef, useState } from 'react';

function useCountUp(target, duration = 1400, start = false) {
  const [val, setVal] = useState(null);
  useEffect(() => {
    if (!start) return;
    // If not numeric, just show the value
    // Only count up plain numbers like "18+" or "3"; years and text stay as written
    const m = String(target).match(/^(\d+)(\+?)$/);
    if (!m || Number(m[1]) >= 1000) { setVal(target); return; }
    const num = Number(m[1]);
    const suffix = m[2];
    const startTime = performance.now();
    const tick = (now) => {
      const p = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const current = Math.round(eased * num);
      setVal(`${current}${suffix}`);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [start, target, duration]);
  return val ?? target;
}

function StatItem({ value, label, delay = 0 }) {
  const ref  = useRef(null);
  const [go, setGo] = useState(false);
  const displayed = useCountUp(value, 1200, go);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) { setGo(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setTimeout(() => setGo(true), delay); io.disconnect(); } }, { threshold: 0.4 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [delay]);

  return (
    <div ref={ref} className="home-stat">
      <strong className="home-stat-val">{displayed}</strong>
      <span className="home-stat-lbl">{label}</span>
    </div>
  );
}

export default function StatsCounter({ stats, certifications }) {
  return (
    <div className="wrap home-stats-inner">
      {stats.map((s, i) => (
        <StatItem key={s.label} value={s.value} label={s.label} delay={i * 120} />
      ))}
    </div>
  );
}

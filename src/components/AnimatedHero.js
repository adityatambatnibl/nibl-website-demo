'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

// Count up from 0 when the number scrolls into view
function CountUp({ to, suffix = '', duration = 1600 }) {
  const ref = useRef(null);
  const [val, setVal] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setVal(to); return; }
    let raf;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / duration);
        setVal(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to, duration]);
  return <b ref={ref}>{val.toLocaleString('en-IN')}{suffix}</b>;
}

// Animated deep-groove ball bearing: inner ring spins, ball set + cage follow at ~40% speed
function SpinningBearing() {
  const balls = Array.from({ length: 9 }, (_, i) => {
    const a = (i / 9) * Math.PI * 2;
    return { x: 200 + 128 * Math.cos(a), y: 200 + 128 * Math.sin(a) };
  });
  return (
    <svg className="ah-bearing" viewBox="0 0 400 400" aria-hidden="true">
      <defs>
        <radialGradient id="ahBall" cx="35%" cy="30%" r="70%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".35" stopColor="#d9dee5" />
          <stop offset="1" stopColor="#5b6573" />
        </radialGradient>
        <linearGradient id="ahRing" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f3f5f8" />
          <stop offset=".45" stopColor="#a9b2be" />
          <stop offset=".55" stopColor="#c9d0d9" />
          <stop offset="1" stopColor="#6c7684" />
        </linearGradient>
        <linearGradient id="ahRing2" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#eef1f5" />
          <stop offset=".5" stopColor="#97a1ae" />
          <stop offset="1" stopColor="#d5dbe2" />
        </linearGradient>
        <radialGradient id="ahGlow"><stop offset="0" stopColor="#E1243F" stopOpacity=".35" /><stop offset="1" stopColor="#E1243F" stopOpacity="0" /></radialGradient>
      </defs>
      <circle cx="200" cy="200" r="200" fill="url(#ahGlow)" />
      {/* outer ring (fixed) */}
      <circle cx="200" cy="200" r="178" fill="none" stroke="url(#ahRing)" strokeWidth="44" />
      <circle cx="200" cy="200" r="156" fill="none" stroke="#2b323c" strokeWidth="2" opacity=".6" />
      <circle cx="200" cy="200" r="199" fill="none" stroke="#ffffff" strokeOpacity=".25" strokeWidth="1.5" />
      {/* ball set + red cage */}
      <g className="ah-cage">
        <circle cx="200" cy="200" r="128" fill="none" stroke="#C8102E" strokeWidth="10" strokeOpacity=".9" />
        {balls.map((b, i) => (
          <circle key={i} cx={b.x} cy={b.y} r="24" fill="url(#ahBall)" stroke="#3a4350" strokeWidth="1" />
        ))}
      </g>
      {/* inner ring (rotates) */}
      <g className="ah-inner">
        <circle cx="200" cy="200" r="86" fill="none" stroke="url(#ahRing2)" strokeWidth="34" />
        <circle cx="200" cy="200" r="102" fill="none" stroke="#2b323c" strokeWidth="2" opacity=".6" />
        <text x="200" y="121" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono),monospace" fill="#3a4350" letterSpacing="3">NIBL · INDIA</text>
      </g>
      <circle cx="200" cy="200" r="69" fill="#161b22" />
      <circle cx="200" cy="200" r="69" fill="none" stroke="#ffffff" strokeOpacity=".15" />
    </svg>
  );
}

export default function AnimatedHero() {
  return (
    <>
      <section className="ah">
        <div className="ah-bg" aria-hidden="true" />
        <div className="wrap ah-grid">
          <div className="ah-copy">
            <div className="ah-eyebrow ah-up" style={{ '--d': '0ms' }}>Ball · Roller · Needle · Thrust · Cam Followers</div>
            <h1 className="ah-up" style={{ '--d': '120ms' }}>
              Precision bearings that keep <span>industry running</span>.
            </h1>
            <p className="ah-up" style={{ '--d': '240ms' }}>
              NRB Industrial Bearings designs and manufactures bearings from 5&nbsp;mm to 460&nbsp;mm for gearboxes, textile machines, pumps, cranes, machine tools and more, and develops custom bearings for OEMs at our DSIR-recognised R&amp;D centre.
            </p>
            <div className="ah-ctas ah-up" style={{ '--d': '360ms' }}>
              <Link className="ah-btn primary" href="/products/">Explore products</Link>
              <Link className="ah-btn ghost" href="/contact/">Request a quote</Link>
            </div>
          </div>
          <div className="ah-visual ah-zoom">
            <SpinningBearing />
            <div className="ah-chip c1">Dimensional tables &amp; load ratings</div>
            <div className="ah-chip c2">Custom OEM designs</div>
          </div>
        </div>
        <div className="ah-scroll" aria-hidden="true"><span /></div>
      </section>

      <section className="ah-stats">
        <div className="wrap ah-stats-grid">
          <div className="ah-stat"><CountUp to={17} /><span>bearing families</span></div>
          <div className="ah-stat"><CountUp to={1300} suffix="+" /><span>catalogue sizes</span></div>
          <div className="ah-stat"><b>5–460<small> mm</small></b><span>bore to outer diameter</span></div>
          <div className="ah-stat"><CountUp to={15} /><span>industries served</span></div>
          <div className="ah-stat"><CountUp to={2} /><span>patents granted</span></div>
        </div>
      </section>
    </>
  );
}

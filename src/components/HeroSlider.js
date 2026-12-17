'use client';

import { useEffect, useState } from 'react';

const slides = [
  { src: '/images/reference/home_1.jpg', alt: 'NRB Industrial Bearings exhibition and manufacturing showcase' },
  { src: '/images/reference/precision-bearings.jpg', alt: 'Precision industrial bearings' },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrent((index) => (index + 1) % slides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  const move = (direction) => {
    setCurrent((index) => (index + direction + slides.length) % slides.length);
  };

  return (
    <section className="hero-slider" id="home" aria-label="Featured content">
      <div className="slider-container">
        {slides.map((slide, index) => (
          <div className={`slide ${index === current ? 'active' : ''}`} key={slide.src}>
            <img src={slide.src} alt={slide.alt} />
            <div className="slide-overlay" />
          </div>
        ))}
      </div>
      <button className="slider-arrow prev" onClick={() => move(-1)} aria-label="Previous slide">‹</button>
      <button className="slider-arrow next" onClick={() => move(1)} aria-label="Next slide">›</button>
    </section>
  );
}

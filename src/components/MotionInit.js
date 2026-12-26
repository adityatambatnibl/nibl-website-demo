'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/** Scroll-reveal motion for the whole site.
 *  - Content blocks fade + rise as they enter the screen; cards in a grid stagger.
 *  - Content stays fully visible if JavaScript is off or the visitor prefers reduced motion.
 *  - Data tables, the hero slider, header and 3D viewers are never animated. */
const SKIP = 'script, style, .hero-slider, .main-header, .main-nav, .top-bar, table, .bt-table, .pd-scroll, canvas, .bt-dim-modal, footer';

export default function MotionInit() {
  const path = usePathname();

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const main = document.querySelector('main');
    if (!main) return;
    document.documentElement.classList.add('motion');

    const targets = new Set();
    // 1) every block directly inside a page wrapper
    main.querySelectorAll('.wrap > *, .pd > *, .pd-block > *').forEach((el) => targets.add(el));
    // 2) cards inside any grid/flex-wrap list get a stagger
    main.querySelectorAll('*').forEach((el) => {
      if (el.children.length < 2 || el.closest(SKIP)) return;
      const cs = getComputedStyle(el);
      const isGrid = cs.display === 'grid' || (cs.display === 'flex' && cs.flexWrap === 'wrap');
      if (!isGrid) return;
      [...el.children].forEach((c, i) => { c.style.setProperty('--rv-d', `${Math.min(i, 8) * 70}ms`); targets.add(c); });
    });

    const list = [...targets].filter((el) => !el.closest(SKIP) && !el.matches(SKIP) && !el.classList.contains('rv-in'));
    // a parent that is itself revealed shouldn't hide its revealed children twice
    const final = list.filter((el) => !list.some((o) => o !== el && o.contains(el) && !o.parentElement?.matches('.wrap')) || el.style.getPropertyValue('--rv-d'));

    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('rv-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });

    final.slice(0, 400).forEach((el) => { el.classList.add('rv'); io.observe(el); });

    // header shadow once the page scrolls
    const nav = document.querySelector('.main-nav');
    const onScroll = () => nav && nav.classList.toggle('scrolled', window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    // safety net: never leave content hidden (e.g. effect re-run in edit mode)
    const failsafe = setTimeout(() => document.querySelectorAll('.rv:not(.rv-in)').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) el.classList.add('rv-in');
    }), 1500);

    return () => { io.disconnect(); clearTimeout(failsafe); window.removeEventListener('scroll', onScroll); };
  }, [path]);

  return null;
}

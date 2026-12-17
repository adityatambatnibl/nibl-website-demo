'use client';
import { useState } from 'react';
import { investorSections } from '@/data/investors';

export default function InvestorTabs() {
  const [active, setActive] = useState(0);
  const sec = investorSections[active];
  return (
    <div className="inv">
      <div className="invnav" role="tablist">
        {investorSections.map((s, i) => (
          <button key={s.title} role="tab" aria-selected={i === active} className={i === active ? 'on' : undefined} onClick={() => setActive(i)}>{s.title}</button>
        ))}
      </div>
      <div className="doclist" role="tabpanel">
        {sec.docs.map((d) => (
          <div className="doc" key={d.name}>
            <span>{d.name}</span>
            {d.file ? <a href={d.file} target="_blank" rel="noopener">PDF ↓</a> : <span className="soon">Coming soon</span>}
          </div>
        ))}
      </div>
    </div>
  );
}

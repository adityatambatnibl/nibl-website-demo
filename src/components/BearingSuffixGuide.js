'use client';

import { useState } from 'react';

const COMMON_SUFFIXES = [
  { code: '2RS / RS', category: 'Sealing', name: 'Nitrile Rubber Contact Seal', desc: 'Contact seal made of oil-resistant nitrile rubber with sheet steel reinforcement. Provides excellent protection against moisture, dust and contamination.' },
  { code: 'ZZ / 2Z', category: 'Sealing', name: 'Non-Contact Metal Shields', desc: 'Sheet steel shields fitted into outer ring recesses. Zero frictional torque increase, ideal for high-speed operation where grease retention is primary.' },
  { code: 'EE', category: 'Sealing', name: 'Dual Labyrinth Contact Seals', desc: 'Synthetic rubber seals fitted to track rollers, yoke rollers and bottom rollers for severe outdoor and dirty environment protection.' },
  { code: 'PP', category: 'Sealing', name: 'Cam Follower Axial Contact Seals', desc: 'Friction rings on both sides of stud-type and yoke-type track runners protecting against heavy abrasive particles.' },
  { code: 'C3', category: 'Clearance', name: 'Radial Internal Clearance > Normal', desc: 'Higher internal radial play than Normal (CN). Essential when heat expansion of inner ring reduces running clearance or for thermal gradients.' },
  { code: 'C4', category: 'Clearance', name: 'Radial Internal Clearance > C3', desc: 'Extra loose internal clearance for heavy vibrating screens, continuous casters and severe thermal shock applications.' },
  { code: 'C2', category: 'Clearance', name: 'Radial Internal Clearance < Normal', desc: 'Tight internal clearance for applications requiring maximum rigidity, minimal runout and vibration dampening.' },
  { code: 'M / ECM', category: 'Cage', name: 'Machined Brass Cage', desc: 'Solid machined brass cage guided on rolling elements or rings. Exceptional resistance to vibration, shock loads and high operating temperatures.' },
  { code: 'J / W', category: 'Cage', name: 'Pressed Sheet Steel Cage', desc: 'Lightweight stamped steel cage. Standard for general industrial duty, offering low friction and high grease circulation.' },
  { code: 'TN9 / TVH', category: 'Cage', name: 'Glass-Fibre Reinforced Polyamide Cage', desc: 'Injection-moulded nylon cage. Very low inertia, quiet running, operating temperature capability up to +120°C.' },
  { code: 'W33', category: 'Lubrication', name: 'Outer Ring Lubrication Feature', desc: 'Annular lubrication groove and three oil holes machined into outer ring OD for direct grease replenishment into raceways.' },
  { code: 'K', category: 'Bore', name: 'Tapered Bore (Taper 1:12)', desc: 'Tapered inner ring bore designed for mounting on tapered shaft seats or cylindrical shafts using an adapter sleeve (H series).' },
  { code: 'NR', category: 'Locating', name: 'Snap Ring & Groove in Outer Ring', desc: 'Allows simplified axial location inside the housing bore using a snap ring, eliminating the need for housing retention shoulders.' },
  { code: 'B', category: 'Contact', name: '40° Nominal Contact Angle', desc: 'Angular contact ball bearing internal geometry optimized for high axial thrust capacity in one direction.' },
];

export default function BearingSuffixGuide({ compact = false }) {
  const [filterCat, setFilterCat] = useState('All');
  const [search, setSearch] = useState('');

  const categories = ['All', 'Sealing', 'Clearance', 'Cage', 'Lubrication', 'Bore', 'Locating'];

  const filtered = COMMON_SUFFIXES.filter((s) => {
    if (filterCat !== 'All' && s.category !== filterCat) return false;
    if (search) {
      const q = search.toLowerCase();
      return (
        s.code.toLowerCase().includes(q) ||
        s.name.toLowerCase().includes(q) ||
        s.desc.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className={`bsuffix-card ${compact ? 'is-compact' : ''}`}>
      <div className="bsuffix-head">
        <div>
          <span className="eyebrow" style={{ color: 'var(--red)', margin: 0 }}>Designation Guide</span>
          <h3 style={{ fontSize: 20, margin: '4px 0 0' }}>Bearing Suffix &amp; Code Decoder</h3>
          <p style={{ fontSize: 13, color: 'var(--ink2)', margin: '4px 0 0' }}>
            Decode standard NIBL suffixes for sealing, internal clearance, cage material and mounting features.
          </p>
        </div>
        <div className="bsuffix-search-box">
          <input
            type="search"
            placeholder="Search suffix (e.g. 2RS, C3, M)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bsuffix-input"
          />
        </div>
      </div>

      <div className="bsuffix-cats" role="tablist">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            className={`bsuffix-cat-btn ${filterCat === c ? 'on' : ''}`}
            onClick={() => setFilterCat(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="bsuffix-grid">
        {filtered.map((item) => (
          <div className="bsuffix-item" key={item.code}>
            <div className="bsuffix-badge-row">
              <span className="bsuffix-code">{item.code}</span>
              <span className="bsuffix-cat-tag">{item.category}</span>
            </div>
            <strong className="bsuffix-name">{item.name}</strong>
            <p className="bsuffix-desc">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

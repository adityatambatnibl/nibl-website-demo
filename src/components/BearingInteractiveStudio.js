'use client';

import { useState } from 'react';
import Bearing3DViewer from './Bearing3DViewer';
import BearingSchematic from './BearingSchematic';

export default function BearingInteractiveStudio({
  slug,
  name,
  photoSrc = null,
  bore = [25, 52],
  od = [52, 100],
  width = 15,
  category = 'ball',
}) {
  const [viewMode, setViewMode] = useState('3d'); // '3d' | 'schematic'
  const [activeUnit, setActiveUnit] = useState('mm'); // 'mm' | 'inch'

  const nominalD = Array.isArray(bore) ? bore[0] || 25 : 25;
  const nominalOD = Array.isArray(od) ? od[0] || 52 : 52;
  const nominalW = typeof width === 'number' ? width : 15;

  const schematicType =
    category?.toLowerCase().includes('roller') ? 'roller' : 'ball';

  return (
    <div className="bstudio-wrap">
      <div className="bstudio-tabs" role="tablist" aria-label="Visual representation mode">
        <button
          type="button"
          className={`bstudio-tab ${viewMode === '3d' ? 'on' : ''}`}
          onClick={() => setViewMode('3d')}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
            <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
            <line x1="12" y1="22.08" x2="12" y2="12" />
          </svg>
          <span>3D Interactive Model</span>
        </button>
        <button
          type="button"
          className={`bstudio-tab ${viewMode === 'schematic' ? 'on' : ''}`}
          onClick={() => setViewMode('schematic')}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
            <line x1="3" y1="9" x2="21" y2="9" />
            <line x1="9" y1="21" x2="9" y2="9" />
          </svg>
          <span>2D CAD Schematic</span>
        </button>

        {viewMode === 'schematic' && (
          <div className="bstudio-unit-switch">
            <button
              type="button"
              className={`bstudio-unit-btn ${activeUnit === 'mm' ? 'on' : ''}`}
              onClick={() => setActiveUnit('mm')}
            >
              mm
            </button>
            <button
              type="button"
              className={`bstudio-unit-btn ${activeUnit === 'inch' ? 'on' : ''}`}
              onClick={() => setActiveUnit('inch')}
            >
              inch
            </button>
          </div>
        )}
      </div>

      <div className="bstudio-content">
        {viewMode === '3d' ? (
          <Bearing3DViewer
            slug={slug}
            name={name}
            height={390}
            showPhotoToggle
            photoSrc={photoSrc}
          />
        ) : (
          <BearingSchematic
            slug={slug}
            d={nominalD}
            D={nominalOD}
            B={nominalW}
            r={1.0}
            unit={activeUnit}
            productName={name}
            showHead={false}
            compact
          />
        )}
      </div>
    </div>
  );
}

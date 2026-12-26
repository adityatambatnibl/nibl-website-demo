'use client';

import { useMemo, useState, useEffect } from 'react';
import Link from 'next/link';
import DgbbModalViews from './DgbbModalViews';
import Model3DTabs, { modelSize } from './Model3DTabs';
import CrbModalViews from './CrbModalViews';
import { rowTypes } from './typeViews';
import SpecSheet, { hasSpec } from './SpecSheet';
import BearingSchematic from './BearingSchematic';

function parseNum(v) {
  if (v === null || v === undefined) return null;
  const s = String(v).replace(/,/g, '').trim();
  const n = Number(s);
  return Number.isFinite(n) && s !== '' ? n : null;
}

// Remove catalogue page references like "(pp. 160–175)" from text shown on the site
const stripPages = (s) => String(s || '')
  .replace(/\s*\((?:see\s+)?(?:catalogue\s+)?pp?\.\s*[\d–\-,\s]+\)/gi, '')
  .replace(/\s*(?:catalogue\s+)?pp?\.\s*\d+(?:\s*[–-]\s*\d+)?/gi, '')
  .replace(/\s+\./g, '.')
  .trim();

// Columns shown by default: up to 2 part-number columns + 5 key values (e.g. d, D, B, C, C0)
const MAX_DESIG_COLS = 2;
const MAX_VALUE_COLS = 5;

function uniqueExtraGroups(columns) {
  const seen = new Set();
  const groups = [];
  for (const col of columns) {
    if (col.default) continue;
    const g = col.group || 'More Specs';
    if (!seen.has(g)) {
      seen.add(g);
      groups.push(g);
    }
  }
  return groups;
}

export default function BearingTable({
  catalogue,
  productName,
  compact = false,
  onSelectRow = null,
}) {
  const groups = catalogue?.groups || [];
  const slug = catalogue?.slug;
  const [groupId, setGroupId] = useState(groups[0]?.id || '');
  const [query, setQuery] = useState('');
  const [boreMin, setBoreMin] = useState('');
  const [boreMax, setBoreMax] = useState('');
  const [showAllCols, setShowAllCols] = useState(false);
  const [enabledColKeys, setEnabledColKeys] = useState(() => new Set());
  const [showAllRows, setShowAllRows] = useState(false);
  const [unitSystem, setUnitSystem] = useState('metric'); // 'metric' | 'imperial'
  const [selectedRow, setSelectedRow] = useState(null); // active row for dimension modal

  // Handle escape key to close modal
  useEffect(() => {
    if (!selectedRow) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedRow(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedRow]);

  const activeGroup = useMemo(
    () => groups.find((g) => g.id === groupId) || groups[0],
    [groups, groupId]
  );

  const extraGroups = useMemo(
    () => (activeGroup ? uniqueExtraGroups(activeGroup.columns) : []),
    [activeGroup]
  );

  const optionalCols = useMemo(
    () => (activeGroup ? activeGroup.columns.filter((c) => !c.default) : []),
    [activeGroup]
  );

  const visibleColumns = useMemo(() => {
    if (!activeGroup) return [];
    if (activeGroup.layout === 'catalogue') return activeGroup.columns.filter((c) => !c.hidden && !c.modalOnly);
    if (showAllCols) return activeGroup.columns;
    const defaults = activeGroup.columns.filter((c) => c.default);
    const desig = defaults.filter((c) => c.role === 'designation').slice(0, MAX_DESIG_COLS);
    const values = defaults.filter((c) => c.role !== 'designation').slice(0, MAX_VALUE_COLS);
    const keep = new Set([...desig, ...values].map((c) => c.key));
    return activeGroup.columns.filter((c) => keep.has(c.key));
  }, [activeGroup, showAllCols]);

  const filteredRows = useMemo(() => {
    if (!activeGroup) return [];
    const q = query.trim().toLowerCase();
    const minB = boreMin !== '' ? Number(boreMin) : null;
    const maxB = boreMax !== '' ? Number(boreMax) : null;
    const bKey = activeGroup.boreKey || 'd';

    return activeGroup.rows.filter((row) => {
      if (q) {
        const hay = Object.values(row).join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (minB !== null || maxB !== null) {
        const bv = parseNum(row[bKey]);
        if (bv === null) return false;
        const compareVal = unitSystem === 'imperial' ? bv / 25.4 : bv;
        if (minB !== null && compareVal < minB) return false;
        if (maxB !== null && compareVal > maxB) return false;
      }
      return true;
    });
  }, [activeGroup, query, boreMin, boreMax, unitSystem]);

  const rowLimit = compact ? 15 : 20;
  const displayedRows = showAllRows || filteredRows.length <= 30 ? filteredRows : filteredRows.slice(0, rowLimit);

  if (!activeGroup) return null;

  const toggleGroupCols = (groupName) => {
    const keysInGroup = activeGroup.columns
      .filter((c) => !c.default && (c.group || 'More Specs') === groupName)
      .map((c) => c.key);
    const allOn = keysInGroup.every((k) => showAllCols || enabledColKeys.has(k));
    setShowAllCols(false);
    setEnabledColKeys((prev) => {
      const next = new Set(prev);
      if (allOn) {
        keysInGroup.forEach((k) => next.delete(k));
      } else {
        keysInGroup.forEach((k) => next.add(k));
      }
      return next;
    });
  };

  const toggleSingleCol = (key) => {
    if (showAllCols) {
      const next = new Set(optionalCols.map((c) => c.key));
      next.delete(key);
      setShowAllCols(false);
      setEnabledColKeys(next);
      return;
    }
    setEnabledColKeys((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const resetColumns = () => {
    setShowAllCols(false);
    setEnabledColKeys(new Set());
  };

  const formatCellValue = (val, col) => {
    if (val === null || val === undefined || val === '-') return '-';
    if (col.role === 'designation') return val;
    if (unitSystem === 'metric') {
      // Consistent number style: load ratings without trailing zeros, speeds with thousands commas
      const n = parseNum(val);
      if (n === null) return val;
      const u = (col.unit || '').toLowerCase();
      if (u === 'kn') return String(Number(n.toFixed(2)));
      if (u === 'rpm' || u === 'r/min') return n.toLocaleString('en-US');
      return val;
    }

    const num = parseNum(val);
    if (num === null) return val;

    const unit = (col.unit || '').toLowerCase();
    if (unit === 'mm') return (num / 25.4).toFixed(3);
    if (unit === 'kg') return (num * 2.20462).toFixed(2);
    if (unit === 'kn') return (num * 224.809).toFixed(0);
    return val;
  };

  const formatColumnUnit = (unit) => {
    if (!unit) return '';
    if (unitSystem === 'metric') return unit;
    const u = unit.toLowerCase();
    if (u === 'mm') return 'in';
    if (u === 'kg') return 'lb';
    if (u === 'kn') return 'lbf';
    return unit;
  };

  const quoteKey = activeGroup.quoteKey || activeGroup.columns.find((c) => c.role === 'designation')?.key;

  // Extract dimensions for the currently selected row in modal
  const selectedDimensions = useMemo(() => {
    if (!selectedRow) return null;
    const bKey = activeGroup.boreKey || 'd';
    const row = selectedRow.row;
    const dVal = parseNum(row[bKey]) || parseNum(row.d) || parseNum(row.d_1) || 25;
    const DVal = parseNum(row.D) || parseNum(row.D_1) || parseNum(row.d_1) || dVal * 2;
    const BVal = parseNum(row.B) || parseNum(row.C) || parseNum(row.T) || parseNum(row.H) || 15;
    const rVal = parseNum(row.r) || parseNum(row.r_min) || 1.0;

    return {
      d: dVal,
      D: DVal,
      B: BVal,
      r: rVal,
      // Abutment sizes only when the catalogue gives them (never estimated)
      da: parseNum(row.daMin) || parseNum(row.da) || null,
      Da: parseNum(row.DaMax) || parseNum(row.Da) || null,
    };
  }, [selectedRow, activeGroup]);

  const bearingPhoto = activeGroup?.image || (slug && !catalogue?.noProductPhoto ? `/images/products/${slug}.jpg` : null);

  return (
    <div className="bt-wrap">
      {groups.length > 1 && (() => {
        const renderTab = (g) => (
          <button
            key={g.id}
            type="button"
            role="tab"
            aria-selected={g.id === activeGroup.id}
            className={`bt-tab ${g.id === activeGroup.id ? 'on' : ''}`}
            onClick={() => {
              setGroupId(g.id);
              setShowAllRows(false);
              setSelectedRow(null);
            }}
          >
            <span>{stripPages(g.label)}</span>
            <span className="bt-tab-count">{g.rows.length}</span>
          </button>
        );
        const sections = [...new Set(groups.map((g) => g.section).filter(Boolean))];
        if (!sections.length) {
          return (
            <div className="bt-tabs" role="tablist" aria-label="Series tabs">
              {groups.map(renderTab)}
            </div>
          );
        }
        return (
          <div className="bt-tabsecs">
            {sections.map((sec) => (
              <div className="bt-tabsec" key={sec}>
                <span className="bt-tabsec-label">{sec}</span>
                <div className="bt-tabs" role="tablist" aria-label={`${sec} series`}>
                  {groups.filter((g) => g.section === sec).map(renderTab)}
                </div>
              </div>
            ))}
          </div>
        );
      })()}

      <div className="bt-meta">
        <div>
          <p className="bt-desc">{stripPages(activeGroup.description)}</p>
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
          {!activeGroup.noUnitToggle && (
          <div className="bt-unit-toggle" role="group" aria-label="Unit system switcher">
            <span className="bt-unit-label">Units:</span>
            <button
              type="button"
              className={`bt-unit-btn ${unitSystem === 'metric' ? 'on' : ''}`}
              onClick={() => setUnitSystem('metric')}
            >
              Metric (mm)
            </button>
            <button
              type="button"
              className={`bt-unit-btn ${unitSystem === 'imperial' ? 'on' : ''}`}
              onClick={() => setUnitSystem('imperial')}
            >
              Imperial (in)
            </button>
          </div>
          )}

        </div>
      </div>

      <div className="bt-toolbar">
        <div className="bt-filters">
          <input
            type="search"
            className="bt-input"
            placeholder="Filter by part no. or value…"
            aria-label="Filter bearings"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setShowAllRows(false);
            }}
          />
          <label className="bt-num-field">
            <span>Bore min</span>
            <input
              type="number"
              min="0"
              step="any"
              placeholder={unitSystem === 'imperial' ? 'in' : 'mm'}
              value={boreMin}
              onChange={(e) => {
                setBoreMin(e.target.value);
                setShowAllRows(false);
              }}
            />
          </label>
          <label className="bt-num-field">
            <span>max</span>
            <input
              type="number"
              min="0"
              step="any"
              placeholder={unitSystem === 'imperial' ? 'in' : 'mm'}
              value={boreMax}
              onChange={(e) => {
                setBoreMax(e.target.value);
                setShowAllRows(false);
              }}
            />
          </label>
          {(query || boreMin || boreMax) && (
            <button
              type="button"
              className="bt-clear"
              onClick={() => {
                setQuery('');
                setBoreMin('');
                setBoreMax('');
              }}
            >
              Reset
            </button>
          )}
        </div>

        <div className="bt-count">
          Showing <strong>{displayedRows.length}</strong> of <strong>{filteredRows.length}</strong>
          {filteredRows.length !== activeGroup.rows.length && ` (${activeGroup.rows.length} total)`}
        </div>
      </div>

      {activeGroup.layout !== 'catalogue' && (activeGroup.columns.length > visibleColumns.length || showAllCols) ? (
        <div className="bt-colbar">
          <span className="bt-colbar-label">Tap a row for full dimensions and drawing.</span>
          <button type="button" className="bt-col-btn" onClick={() => setShowAllCols((v) => !v)}>
            {showAllCols ? 'Show key columns only' : `Show all ${activeGroup.columns.length} columns`}
          </button>
        </div>
      ) : null}

      <div className="bt-scroll">
        <table className="bt-table">
          <thead>
            {visibleColumns.some((c) => c.hgroup) ? (
              <>
                <tr className="bt-head-groups">
                  {(() => {
                    // Build the top header row: grouped columns share one cell, others span both rows
                    const cells = [];
                    visibleColumns.forEach((col, i) => {
                      if (col.hgroup) {
                        if (i > 0 && visibleColumns[i - 1].hgroup === col.hgroup) return;
                        const span = visibleColumns.slice(i).findIndex((c) => c.hgroup !== col.hgroup);
                        cells.push(
                          <th key={'g' + col.key} colSpan={span === -1 ? visibleColumns.length - i : span} className="bt-group-th">
                            {col.hgroup}
                          </th>
                        );
                      } else {
                        cells.push(
                          <th key={col.key} rowSpan={2} className={col.role === 'designation' ? 'is-desig' : 'is-num'}>
                            <span className="bt-th-lbl">{col.label}</span>
                            {col.unit && <span className="bt-th-unit">{formatColumnUnit(col.unit)}</span>}
                          </th>
                        );
                      }
                    });
                    return cells;
                  })()}
                  <th rowSpan={2} className="is-act">Quote</th>
                </tr>
                <tr className="bt-head-sub">
                  {visibleColumns.filter((c) => c.hgroup).map((col) => (
                    <th key={col.key} className={col.role === 'designation' ? 'is-desig' : 'is-num'}>
                      <span className="bt-th-lbl">{col.label}</span>
                      {col.unit && col.showUnit !== false && <span className="bt-th-unit">{formatColumnUnit(col.unit)}</span>}
                    </th>
                  ))}
                </tr>
              </>
            ) : (
              <tr>
                {visibleColumns.map((col) => (
                  <th key={col.key} className={col.role === 'designation' ? 'is-desig' : 'is-num'}>
                    <span className="bt-th-lbl">{col.label}</span>
                    {col.unit && <span className="bt-th-unit">{formatColumnUnit(col.unit)}</span>}
                  </th>
                ))}
                <th className="is-act">Quote</th>
              </tr>
            )}
          </thead>
          <tbody>
            {displayedRows.length === 0 ? (
              <tr>
                <td colSpan={visibleColumns.length + 1} className="bt-empty">
                  No bearing designations match your current filter.
                </td>
              </tr>
            ) : (
              displayedRows.map((row, idx) => {
                const desigVal = (quoteKey && row[quoteKey]) || productName || 'Bearing';
                const quoteLabel = desigVal !== '-' ? desigVal : productName;
                const isSelected = selectedRow?.index === idx;

                return (
                  <tr
                    key={`${desigVal}-${idx}`}
                    className={`bt-data-row ${isSelected ? 'is-selected-row' : ''}`}
                    onClick={() => {
                      setSelectedRow({ row, desig: quoteLabel, index: idx });
                      if (onSelectRow) onSelectRow(row);
                    }}
                    title="Click to view dimensions and drawing"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedRow({ row, desig: quoteLabel, index: idx });
                      }
                    }}
                  >
                    {visibleColumns.map((col) => {
                      const rawVal = row[col.key];
                      const val = formatCellValue(rawVal, col);
                      return (
                        <td
                          key={col.key}
                          className={
                            col.role === 'designation'
                              ? 'is-desig'
                              : col.unit
                              ? 'is-num'
                              : ''
                          }
                        >
                          {val}
                          {col.subKey && row[col.subKey] && row[col.subKey] !== '-' && (
                            <span className="bt-sub">{col.subLabel} {formatCellValue(row[col.subKey], col)}</span>
                          )}
                        </td>
                      );
                    })}
                    <td className="is-act">
                      <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
                        <Link
                          className="bt-quote"
                          href={`/contact/?product=${encodeURIComponent(quoteLabel)}`}
                          onClick={(e) => e.stopPropagation()}
                        >
                          Quote
                        </Link>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {catalogue?.legend && (
        <p className="bt-legend">
          {catalogue.legend.map(([k, v]) => (
            <span key={k}><b className="mono">{k}</b> {v}</span>
          ))}
        </p>
      )}

      {filteredRows.length > rowLimit && (
        <div className="bt-more">
          <button
            type="button"
            className="btn-line"
            onClick={() => setShowAllRows((v) => !v)}
          >
            {showAllRows
              ? `Show fewer (top ${rowLimit})`
              : `Show all ${filteredRows.length} rows`}
          </button>
        </div>
      )}

      {/* --- DYNAMIC BEARING SPECIFICATION & DIMENSIONS MODAL --- */}
      {selectedRow && selectedDimensions && (
        <div
          className="bt-dim-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Dimensions for ${selectedRow.desig}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedRow(null);
          }}
        >
          <div className="bt-dim-modal">
            <div className="bt-dim-modal-head">
              <div className="bt-dim-head-main">
              {bearingPhoto && hasSpec(slug) && (
                <img src={bearingPhoto} alt="" className="bt-dim-head-photo" />
              )}
              <div>
                <span className="tag" style={{ background: '#1b2430', color: '#fff', fontSize: 11 }}>
                  {productName}
                </span>
                <h3 style={{ fontSize: 24, margin: '6px 0 2px', color: 'var(--ink)' }}>
                  {selectedRow.desig}
                </h3>
                <span className="bt-dim-head-series">
                  Series: {activeGroup.label}
                </span>
              </div>
              </div>
              <button
                type="button"
                className="bt-dim-modal-close"
                onClick={() => setSelectedRow(null)}
                aria-label="Close dimensions modal"
              >
                ✕
              </button>
            </div>

            <div className="bt-dim-modal-body">
              {/* Photo & Schematic Row */}
              <div className={`bt-dim-visual-split${bearingPhoto ? '' : ' no-photo'}${hasSpec(slug) ? ' spec-mode' : ''}`}>
                {bearingPhoto && !hasSpec(slug) && (
                  <div className="bt-dim-photo-box">
                    <span className="bt-dim-box-label">Product Photo</span>
                    <img
                      src={bearingPhoto}
                      alt={selectedRow.desig}
                      className="bt-dim-photo-img"
                    />
                    <span className="bt-dim-photo-badge">{selectedRow.desig}</span>
                  </div>
                )}

                {slug === 'housed-units' ? (
                  <SpecSheet key={selectedRow.index} slug={slug} row={selectedRow.row} group={activeGroup} groups={groups} desig={selectedRow.desig} />
                ) : hasSpec(slug) && rowTypes(slug, selectedRow.row).length > 0 ? (
                  <SpecSheet key={selectedRow.index} slug={slug} row={selectedRow.row} types={(() => { const ts = rowTypes(slug, selectedRow.row); const i = ts.findIndex((x) => x.desig === selectedRow.desig); return i > 0 ? [ts[i], ...ts.filter((_, j) => j !== i)] : ts; })()} />
                ) : slug === 'deep-groove-ball' ? (
                  <DgbbModalViews row={selectedRow.row} unit={unitSystem === 'imperial' ? 'inch' : 'mm'} />
                ) : rowTypes(slug, selectedRow.row).length > 0 ? (
                  <CrbModalViews key={selectedRow.index} slug={slug} row={selectedRow.row} types={rowTypes(slug, selectedRow.row)} />
                ) : (
                  <Model3DTabs
                    slug={slug}
                    size={modelSize(slug, activeGroup.id, selectedRow.row)}
                    drawing={activeGroup.drawing ? (
                  <div className="bt-dim-schematic-box">
                    <span className="bt-dim-box-label">Catalogue drawing</span>
                    <img src={activeGroup.drawing} alt={`${activeGroup.label} dimension drawing`} className="bt-dim-drawing-img" />
                  </div>
                ) : (
                <div className="bt-dim-schematic-box">
                    <span className="bt-dim-box-label">Technical drawing</span>
                    <BearingSchematic
                      slug={slug}
                      d={selectedDimensions.d}
                      D={selectedDimensions.D}
                      B={selectedDimensions.B}
                      r={selectedDimensions.r}
                      da={selectedDimensions.da}
                      Da={selectedDimensions.Da}
                      unit={unitSystem === 'imperial' ? 'inch' : 'mm'}
                      productName={selectedRow.desig}
                      showHead={false}
                      compact
                    />
                </div>
                )}
                  />
                )}
              </div>

              {/* Complete Parameter Readout Grid (not shown when the spec sheet already lists the values) */}
              {!(slug === 'housed-units' || (hasSpec(slug) && rowTypes(slug, selectedRow.row).length > 0)) && (
              <div className="bt-dim-specs-grid">
                {activeGroup.columns.map((col) => {
                  const val = selectedRow.row[col.key];
                  if (col.hidden || val === null || val === undefined || val === '-' || val === '') return null;
                  const subVal = col.subKey ? selectedRow.row[col.subKey] : null;
                  const formatted = formatCellValue(val, col);
                  const unitLbl = formatColumnUnit(col.unit);

                  return (
                    <div className="bt-dim-spec-cell" key={col.key}>
                      <span className="lbl">{col.label}</span>
                      <strong className="mono">{formatted} {unitLbl}</strong>
                      {subVal && subVal !== '-' && <span className="bt-sub">{col.subLabel} {subVal}</span>}
                    </div>
                  );
                })}
              </div>
              )}
            </div>

            <div className="bt-dim-modal-foot">
              <span style={{ fontSize: 13, color: 'var(--ink2)' }}>
                Exact manufactured tolerances compliant with ISO standards.
              </span>
              <Link
                className="btn"
                href={`/contact/?product=${encodeURIComponent(selectedRow.desig)}`}
                style={{ background: 'var(--red)', borderColor: 'var(--red)', color: '#fff', fontSize: 13 }}
              >
                Request Quote for {selectedRow.desig} →
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

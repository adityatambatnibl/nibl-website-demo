'use client';

import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import BearingTable from './BearingTable';
import ProductCard from './ProductCard';
import Verify from './Verify';
import { loadCatalogue } from '@/data/catalogue/loaders';
import { catalogueRangeText, products, categories, fits, sizeText } from '@/data/products';
import { CATALOGUE_PDF } from '@/data/company';

// `catalogueSummaryBySlug` comes from the server (products/page.js) so the full tables aren't bundled here.
export default function ProductCatalog({ catalogueSummaryBySlug = {} }) {
  const params = useSearchParams();
  const router = useRouter();
  const type = params.get('type') || 'All';
  const q = params.get('q') || '';
  const bore = params.get('bore') || '';
  const od = params.get('od') || '';
  const [viewMode, setViewMode] = useState('cards'); // 'cards' | 'summary' | 'tables'
  const [activeTableSlug, setActiveTableSlug] = useState('deep-groove-ball');
  const [showAllSummaryCols, setShowAllSummaryCols] = useState(false);

  const set = (key, value) => {
    const next = new URLSearchParams(params.toString());
    if (value && value !== 'All') next.set(key, value); else next.delete(key);
    const s = next.toString();
    router.replace(`/products/${s ? `?${s}` : ''}`, { scroll: false });
  };

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    return products.filter((p) =>
      (type === 'All' || p.category === type) &&
      (!term || `${p.name} ${p.series} ${catalogueRangeText(p)}`.toLowerCase().includes(term)) &&
      fits(p, Number(bore) || 0, Number(od) || 0));
  }, [type, q, bore, od]);

  const tabulatedList = useMemo(
    () => list.filter((p) => catalogueSummaryBySlug[p.slug]),
    [list]
  );

  const selectedCatalogueSlug = catalogueSummaryBySlug[activeTableSlug]
    ? activeTableSlug
    : tabulatedList[0]?.slug || 'deep-groove-ball';

  // Fetch the selected family's table only when the "tables" view is open
  const [activeCatalogue, setActiveCatalogue] = useState(null);
  useEffect(() => {
    if (viewMode !== 'tables') return;
    let live = true;
    setActiveCatalogue(null);
    loadCatalogue(selectedCatalogueSlug).then((c) => { if (live) setActiveCatalogue(c); });
    return () => { live = false; };
  }, [viewMode, selectedCatalogueSlug]);
  const activeProduct = products.find((p) => p.slug === selectedCatalogueSlug);

  const count = (c) => (c === 'All' ? products.length : products.filter((p) => p.category === c).length);

  return (
    <div className="pbar">
      <aside className="filters">
        <div>
          <h4 style={{ marginBottom: 8 }}>Search</h4>
          <input
            aria-label="Search"
            placeholder="Series or name, e.g. 6205, NU, KR"
            value={q}
            onChange={(e) => set('q', e.target.value)}
          />
        </div>

        <div>
          <h4 style={{ marginBottom: 8 }}>Size (mm)</h4>
          <div className="row">
            <input
              aria-label="Bore"
              type="number"
              placeholder="Bore"
              value={bore}
              onChange={(e) => set('bore', e.target.value)}
            />
            <input
              aria-label="Outer diameter"
              type="number"
              placeholder="OD"
              value={od}
              onChange={(e) => set('od', e.target.value)}
            />
          </div>
        </div>

        <div>
          <h4 style={{ marginBottom: 8 }}>Type</h4>
          <div className="chips">
            {['All', ...categories].map((c) => (
              <button
                key={c}
                className={`chip ${c === type ? 'on' : ''}`}
                onClick={() => set('type', c)}
              >
                {c}
                <small>{count(c)}</small>
              </button>
            ))}
          </div>
        </div>

        {(type !== 'All' || q || bore || od) && (
          <button className="btn-line" onClick={() => router.replace('/products/')}>
            Reset filters
          </button>
        )}

        <div style={{ marginTop: 20 }}>
          <a
            className="btn"
            style={{ width: '100%', justifyContent: 'center' }}
            href={CATALOGUE_PDF}
            target="_blank"
            rel="noopener"
          >
            Download full catalogue (PDF)
          </a>
        </div>

        <a
          className="portfolio-card"
          href="/certificates/NIBL-Product-Profile-2026.pdf"
          target="_blank"
          rel="noopener"
        >
          <img src="/images/brochure/portfolio-page1.jpg" alt="NRB Industrial Product Portfolio brochure cover" loading="lazy" />
          <span>Product Portfolio brochure</span>
        </a>

      </aside>

      <div className="pcontent">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
          <span style={{ fontSize: 14, color: 'var(--ink2)' }}>
            <strong>{list.length}</strong> product {list.length === 1 ? 'family' : 'families'}
          </span>

          <div className="view-switch" role="group" aria-label="Catalog view switcher">
            <button
              type="button"
              className={viewMode === 'cards' ? 'on' : ''}
              onClick={() => setViewMode('cards')}
            >
              Gallery
            </button>
            <button
              type="button"
              className={viewMode === 'summary' ? 'on' : ''}
              onClick={() => setViewMode('summary')}
            >
              Range Matrix
            </button>
            <button
              type="button"
              className={viewMode === 'tables' ? 'on' : ''}
              onClick={() => setViewMode('tables')}
            >
              Full Sizes Table
            </button>
          </div>
        </div>

        {list.length === 0 ? (
          <div className="card" style={{ padding: 48, textAlign: 'center' }}>
            <h3 style={{ fontSize: 20 }}>No bearings match those filters</h3>
            <p className="lead" style={{ margin: '8px auto 20px', maxWidth: 480 }}>
              Try loosening your bore or OD range, or search for a specific series designation like 6205, 222, NU or KR.
            </p>
            <button className="btn" onClick={() => router.replace('/products/')}>
              Clear all filters
            </button>
          </div>
        ) : viewMode === 'cards' ? (
          <div className="grid g3">
            {list.map((p) => (
              <ProductCard
                key={p.slug}
                p={p}
                sizeCount={catalogueSummaryBySlug[p.slug]?.totalRows || 0}
              />
            ))}
          </div>
        ) : viewMode === 'summary' ? (
          <div className="bt-wrap">
            <div className="bt-meta">
              <div>
                <strong style={{ fontSize: 15 }}>Bearing Families Range Matrix</strong>
                <p className="bt-desc" style={{ marginTop: 2 }}>
                  Envelope dimensions, series and number of standard sizes for every family.
                </p>
              </div>
              <button
                type="button"
                className={`bt-col-btn ${showAllSummaryCols ? 'on' : ''}`}
                onClick={() => setShowAllSummaryCols((v) => !v)}
              >
                {showAllSummaryCols ? 'Essential columns' : '+ Cage & Variants'}
              </button>
            </div>
            <div className="bt-scroll">
              <table className="bt-table">
                <thead>
                  <tr>
                    <th>Family</th>
                    <th>Category</th>
                    <th className="is-num">Bore Range (mm)</th>
                    <th className="is-num">OD Range (mm)</th>
                    <th className="is-num">Sizes</th>
                    <th>Series</th>
                    {showAllSummaryCols && <th>Cage Design</th>}
                    {showAllSummaryCols && <th>Variants</th>}
                    <th className="is-act">Details</th>
                  </tr>
                </thead>
                <tbody>
                  {list.map((p) => {
                    const cInfo = catalogueSummaryBySlug[p.slug];
                    return (
                      <tr key={p.slug}>
                        <td className="is-desig">
                          <Link href={`/products/${p.slug}/`} style={{ color: 'inherit', textDecoration: 'none' }}>
                            {p.name}
                          </Link>
                        </td>
                        <td>
                          <span className="tag" style={{ fontSize: 11, padding: '2px 7px' }}>
                            {p.category}
                          </span>
                        </td>
                        <td className="is-num">{p.bore ? `${p.bore[0]} – ${p.bore[1]}` : '—'}</td>
                        <td className="is-num">{p.od ? `${p.od[0]} – ${p.od[1]}` : '—'}</td>
                        <td className="is-num">
                          {cInfo ? (
                            <strong style={{ color: 'var(--red)' }}>{cInfo.totalRows}</strong>
                          ) : (
                            <span style={{ color: 'var(--mut)' }}>On request</span>
                          )}
                        </td>
                        <td style={{ fontSize: 12, maxWidth: 260, whiteSpace: 'normal' }}>{p.series}</td>
                        {showAllSummaryCols && <td style={{ fontSize: 12 }}>{p.cage || '—'}</td>}
                        {showAllSummaryCols && <td style={{ fontSize: 12 }}>{p.variants || '—'}</td>}
                        <td className="is-act">
                          <Link className="bt-quote" href={`/products/${p.slug}/`}>
                            Specs
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="bt-explorer">
            <div className="bt-family-pills" role="tablist" aria-label="Select bearing family table">
              {tabulatedList.map((p) => (
                <button
                  key={p.slug}
                  type="button"
                  className={`bt-family-pill ${selectedCatalogueSlug === p.slug ? 'on' : ''}`}
                  onClick={() => setActiveTableSlug(p.slug)}
                >
                  <span>{p.name}</span>
                  <small>({catalogueSummaryBySlug[p.slug]?.totalRows || 0})</small>
                </button>
              ))}
            </div>

            {!activeCatalogue && <p style={{ padding: 24, color: "var(--mut)" }}>Loading sizes…</p>}
            {activeCatalogue && activeProduct && (
              <div className="bt-explorer-card">
                <div className="bt-explorer-head">
                  <div>
                    <span className="eyebrow">{activeProduct.category} Bearings</span>
                    <h3>{activeProduct.name}</h3>
                  </div>
                  <Link className="btn" href={`/products/${activeProduct.slug}/`}>
                    View {activeProduct.name} details →
                  </Link>
                </div>
                <BearingTable catalogue={activeCatalogue} productName={activeProduct.name} />
              </div>
            )}
          </div>
        )}
      </div>

      <Verify />
    </div>
  );
}

import DesignCards from './DesignCards';
import HousedSeries from './HousedSeries';
// Catalogue-based product information blocks. Renders only the parts a product has:
// designs, features, cages, arrangements, shield/seal comparison, suffixes and reference tables.

function RefTable({ t }) {
  return (
    <details className="pd-details">
      <summary><span className="pd-h pd-h-sm">{t.title}</span><span className="pd-more">Show table</span></summary>
      <div className="pd-scroll">
        <table className="pd-table pd-num">
          <thead>
            <tr>
              <th colSpan={t.leadCols.length}>{t.lead}</th>
              {t.groups.map((g) => <th key={g.name} colSpan={g.sub.length}>{g.name}</th>)}
            </tr>
            <tr className="pd-sub">
              {t.leadCols.map((c) => <th key={c}>{c}</th>)}
              {t.groups.flatMap((g) => g.sub.map((s) => <th key={g.name + s}>{s}</th>))}
            </tr>
          </thead>
          <tbody>
            {t.rows.map((r, i) => (
              <tr key={i}>{r.map((v, j) => <td key={j}>{v ?? '–'}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
      {t.unit && <p className="pd-unit">{t.unit}</p>}
    </details>
  );
}

export default function ProductDetails({ d, slug, catalogue }) {
  if (!d) return null;

  // Older format (deep groove): single clearance table
  const tables = d.tables || (d.clearance ? [{
    title: d.clearance.title,
    lead: 'Bore d (mm)',
    leadCols: ['over', 'incl.'],
    groups: d.clearance.groups.map((g) => ({ name: g, sub: ['min', 'max'] })),
    unit: `Values in ${d.clearance.unit}.`,
    rows: d.clearance.rows,
  }] : []);

  return (
    <div className="pd">
      {d.designs && (
        <div className="pd-block">
          <h2 className="pd-h">{d.designsTitle || 'Designs'}</h2>
          {d.designsLead && <p className="pd-lead">{d.designsLead}</p>}
          {d.designsImage && (
            <div className="pd-drawing"><img src={d.designsImage} alt="Bearing designs" loading="lazy" /></div>
          )}
          <DesignCards designs={d.designs} cols={d.designsCols || Math.min(d.designs.length, 3)} slug={slug} catalogue={['magneto', 'taper-roller', 'needle-roller', 'full-complement-needle', 'needle-bushes', 'needle-roller-thrust', 'thrust-plates', 'bottom-roller', 'cam-follower-stud', 'cam-follower-yoke', 'deep-groove-ball', 'cylindrical-roller', 'spherical-roller', 'angular-contact-ball', 'self-aligning-ball'].includes(slug) ? catalogue : null} />
        </div>
      )}

      {d.features && (
        <div className="pd-block">
          <h2 className="pd-h">Design &amp; features</h2>
          <div className="pd-features" style={{ gridTemplateColumns: `repeat(${d.features.length <= 5 ? d.features.length : 3}, 1fr)` }}>
            {d.features.map((f) => (
              <div key={f.title}><h3>{f.title}</h3><p>{f.text}</p></div>
            ))}
          </div>
        </div>
      )}

      {d.series && (
        <div className="pd-block">
          <h2 className="pd-h">{d.seriesTitle || 'Series'}</h2>
          {slug === 'housed-units' && catalogue ? (
            <HousedSeries series={d.series} catalogue={catalogue} />
          ) : (
          <div className="pd-series">
            {d.series.map((x) => (
              <div className="pd-series-card" key={x.code}>
                <img src={x.image} alt={`${x.code} ${x.name}`} loading="lazy" />
                <h3><span className="mono pd-code">{x.code}</span></h3>
                <strong>{x.name}</strong>
                <p>{x.text}</p>
              </div>
            ))}
          </div>
          )}
        </div>
      )}

      {(d.cages || d.arrangements) && (
        <div className={d.cages && d.arrangements ? 'pd-two pd-two-even' : ''}>
          {d.cages && (
            <div className="pd-block">
              <h2 className="pd-h">Cages</h2>
              <div className={d.arrangements ? 'pd-cages' : 'pd-cages pd-cages-row'}>
                {d.cages.map((c) => (
                  <div className="pd-cage" key={c.image}>
                    <img src={c.image} alt={`${c.name} cage`} loading="lazy" />
                    <div>
                      <h3>{c.name}{c.code && <> <span className="mono pd-code">{c.code}</span></>}</h3>
                      <p>{c.series}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {d.arrangements && (
            <div className="pd-block">
              <h2 className="pd-h">Bearing arrangements</h2>
              <div className="pd-arr">
                {d.arrangements.map((a) => (
                  <div className="pd-arr-row" key={a.image}>
                    <img src={a.image} alt={`${a.code} arrangement`} loading="lazy" />
                    <div>
                      <h3><span className="mono pd-code">{a.code}</span> {a.name}</h3>
                      <p>{a.text}</p>
                    </div>
                  </div>
                ))}
              </div>
              {d.pairNote && <p className="pd-small-note">{d.pairNote}</p>}
            </div>
          )}
        </div>
      )}

      {d.comparison && (
        <div className="pd-block">
          <h2 className="pd-h">{d.comparison.title}</h2>
          <div className="pd-scroll" style={d.comparison.columns.length <= 3 ? { maxWidth: 640 } : undefined}>
            <table className="pd-table">
              <thead>
                <tr><th>{d.comparison.lead || ''}</th>{d.comparison.columns.map((c) => <th key={c}>{c}</th>)}</tr>
              </thead>
              <tbody>
                {d.comparison.rows.map(([label, ...cells]) => (
                  <tr key={label}><th scope="row">{label}</th>{cells.map((c, i) => <td key={i}>{c}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
          {d.comparison.note && <p className="pd-small-note">{d.comparison.note}</p>}
        </div>
      )}

      {d.formulas && (
        <div className="pd-block">
          <h2 className="pd-h pd-h-sm">{d.formulas.title}</h2>
          <div className="pd-formulas">
            {d.formulas.lines.map(([when, f]) => (
              <div key={when}><span>{when}</span><b className="mono">{f}</b></div>
            ))}
          </div>
          {d.formulas.note && <p className="pd-small-note">{d.formulas.note}</p>}
        </div>
      )}

      {d.suffixGroups && (
        <div className="pd-block">
          <h2 className="pd-h pd-h-sm">{d.suffixTitle || 'Suffixes'}</h2>
          <div className="pd-sfx">
            {d.suffixGroups.map((g) => (
              <div className="pd-sfx-row" key={g.name}>
                <span className="pd-sfx-name">{g.name}</span>
                {g.items.map(([code, text]) => (
                  <span className="pd-sfx-chip" key={code} title={text}><b className="mono">{code}</b> {text}</span>
                ))}
              </div>
            ))}
          </div>
          {d.precaution && <p className="pd-small-note"><b>Note:</b> {d.precaution}</p>}
        </div>
      )}

      {d.info && d.info.map((b) => (
        <div className="pd-block pd-info" key={b.title}>
          <h2 className="pd-h pd-h-sm">{b.title}</h2>
          <div className="pd-info-row">
            {b.image && <img src={b.image} alt={b.title} loading="lazy" />}
            <div>{b.text.map((t) => <p key={t}>{t}</p>)}</div>
          </div>
        </div>
      ))}

      {tables.map((t) => (
        <div className="pd-block" key={t.title}><RefTable t={t} /></div>
      ))}
    </div>
  );
}

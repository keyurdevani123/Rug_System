import React from 'react'

const grades = [
  { kpsi: '< 30',      quality: 'Very Coarse',    color: '#c0392b', pct: 15 },
  { kpsi: '30 – 60',   quality: 'Coarse',          color: '#e67e22', pct: 30 },
  { kpsi: '60 – 130',  quality: 'Medium Fine',     color: '#f1c40f', pct: 50 },
  { kpsi: '130 – 160', quality: 'Fine',             color: '#27ae60', pct: 65 },
  { kpsi: '160 – 290', quality: 'Very Fine',        color: '#2980b9', pct: 80 },
  { kpsi: '290+',      quality: 'Extremely Fine',   color: '#8B1A1A', pct: 100 },
]

export default function QualityGrading() {
  return (
    <section className="qg-section">
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <p className="section-label">QUALITY STANDARDS</p>
          <h2 className="section-title">Quality Grading System</h2>
          <div className="divider center" />
          <p className="section-desc" style={{ maxWidth: 600, margin: '0 auto' }}>
            Rug quality is measured in Knots Per Square Inch (KPSI) — the higher the KPSI, the
            finer and more detailed the rug. Our collection spans the full spectrum of quality grades.
          </p>
        </div>

        {/* Banner */}
        <div className="qg-banner">
          <i className="fa-solid fa-award" />
          <span>KPSI Corresponds to the Pile Density of Wool</span>
        </div>

        {/* Table */}
        <div className="qg-table-wrap">
          <table className="qg-table">
            <thead>
              <tr>
                <th>KPSI Range</th>
                <th>Quality Grade</th>
                <th>Pile Density</th>
              </tr>
            </thead>
            <tbody>
              {grades.map((g, i) => (
                <tr key={i} className="qg-row">
                  <td className="qg-kpsi">{g.kpsi}</td>
                  <td>
                    <span className="qg-badge" style={{ background: g.color + '18', color: g.color, borderColor: g.color + '40' }}>
                      {g.quality}
                    </span>
                  </td>
                  <td className="qg-bar-cell">
                    <div className="qg-bar-bg">
                      <div
                        className="qg-bar-fill"
                        style={{ width: `${g.pct}%`, background: g.color }}
                      />
                    </div>
                    <span className="qg-pct">{g.pct}%</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Note */}
        <p className="qg-note">
          <i className="fa-solid fa-circle-info" />
          All RugCraft products are graded before delivery. Fine and Very Fine grades are our
          bestsellers for residential and commercial use.
        </p>
      </div>

      <style>{`
        .qg-section {
          background: #faf6f0;
          padding: 80px 0;
        }
        .qg-banner {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          background: linear-gradient(90deg, #8B1A1A 0%, #b02020 100%);
          color: #fff;
          font-weight: 700;
          font-size: 1rem;
          letter-spacing: 0.04em;
          border-radius: 8px;
          padding: 14px 28px;
          margin-bottom: 2rem;
        }
        .qg-banner i { color: #C9A050; font-size: 1.3rem; }

        .qg-table-wrap {
          overflow-x: auto;
          border-radius: 12px;
          box-shadow: 0 4px 24px rgba(0,0,0,0.06);
          background: #fff;
        }
        .qg-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 0.9rem;
        }
        .qg-table thead tr {
          background: #1A1209;
          color: #C9A050;
        }
        .qg-table th {
          padding: 14px 20px;
          text-align: left;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          font-size: 0.75rem;
        }
        .qg-row { border-bottom: 1px solid #f0ebe2; transition: background 0.15s; }
        .qg-row:last-child { border-bottom: none; }
        .qg-row:hover { background: #fdf8f2; }
        .qg-table td { padding: 14px 20px; vertical-align: middle; }

        .qg-kpsi {
          font-family: 'Playfair Display', serif;
          font-weight: 700;
          font-size: 1rem;
          color: #1A1209;
          white-space: nowrap;
        }

        .qg-badge {
          display: inline-block;
          padding: 4px 14px;
          border-radius: 20px;
          font-weight: 600;
          font-size: 0.8rem;
          border: 1.5px solid;
          white-space: nowrap;
        }

        .qg-bar-cell {
          display: flex;
          align-items: center;
          gap: 10px;
          min-width: 180px;
        }
        .qg-bar-bg {
          flex: 1;
          height: 8px;
          background: #eee;
          border-radius: 4px;
          overflow: hidden;
        }
        .qg-bar-fill {
          height: 100%;
          border-radius: 4px;
          transition: width 0.6s ease;
        }
        .qg-pct {
          font-size: 0.75rem;
          color: #888;
          min-width: 34px;
          text-align: right;
        }

        .qg-note {
          margin-top: 1.5rem;
          font-size: 0.83rem;
          color: #6b6058;
          display: flex;
          align-items: flex-start;
          gap: 8px;
          line-height: 1.5;
        }
        .qg-note i { color: #C9A050; margin-top: 2px; flex-shrink: 0; }

        @media (max-width: 640px) {
          .qg-bar-cell { min-width: 120px; }
          .qg-table th, .qg-table td { padding: 10px 12px; }
        }
      `}</style>
    </section>
  )
}

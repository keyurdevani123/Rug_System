import React from 'react'

// Grid columns for desktop rows + connectors: step arrow step arrow step arrow step
// Cols:  1     2     3     4     5     6     7
// Row1: [1]   →     [2]   →     [3]   →     [4]
// Conn:                                      ↓   (col 7)
// Row2: [8]   ←     [7]   ←     [6]   ←     [5]
// Conn: ↓             (col 1)
// Row3: [9]   →     [10]  →     [11]  →     [12]

const STEPS = [
  { id: 1,  label: 'Raw Wool',            icon: 'fa-solid fa-cloud',              desc: 'Sourcing finest wool from local farms' },
  { id: 2,  label: 'Scouring',            icon: 'fa-solid fa-soap',               desc: 'Deep cleaning to remove dirt & grease' },
  { id: 3,  label: 'Yarn Spinning',       icon: 'fa-solid fa-rotate',             desc: 'Spinning wool into strong, even yarn' },
  { id: 4,  label: 'Yarn Dyeing',         icon: 'fa-solid fa-palette',            desc: 'Vibrant natural & chemical dye baths' },
  { id: 5,  label: 'Yarn Opening',        icon: 'fa-solid fa-arrows-spin',        desc: 'Loosening dyed yarn for weaving' },
  { id: 6,  label: 'Designing',           icon: 'fa-solid fa-compass-drafting',   desc: 'Crafting patterns on graph paper' },
  { id: 7,  label: 'Weaving',             icon: 'fa-solid fa-table-cells-large',  desc: 'Hand-knotting on traditional looms' },
  { id: 8,  label: 'Raw Washing',         icon: 'fa-solid fa-hand-sparkles',      desc: 'First wash to set dyes & soften pile' },
  { id: 9,  label: 'Shearing',            icon: 'fa-solid fa-scissors',           desc: 'Leveling pile height for uniformity' },
  { id: 10, label: 'Embossing',           icon: 'fa-solid fa-stamp',              desc: 'Carving designs into the pile surface' },
  { id: 11, label: 'Binding',             icon: 'fa-solid fa-link',               desc: 'Securing edges to prevent fraying' },
  { id: 12, label: 'Final Finishing',     icon: 'fa-solid fa-award',              desc: 'Quality check, trim & ready to ship' },
]

function StepCard({ id, label, icon, desc }) {
  return (
    <div className="rp-step">
      <div className="rp-icon-wrap">
        <i className={icon} />
        <span className="rp-badge">{id}</span>
      </div>
      <h4 className="rp-step-title">{label}</h4>
      <p className="rp-step-desc">{desc}</p>
    </div>
  )
}

export default function RugProcess() {
  const row1 = STEPS.slice(0, 4)                    // 1→2→3→4  (L to R)
  const row2 = [...STEPS.slice(4, 8)].reverse()     // 8←7←6←5  (flow R to L, step 5 at far right)
  const row3 = STEPS.slice(8, 12)                   // 9→10→11→12 (L to R)

  return (
    <section className="rp-section">
      <div className="container">
        <div className="rp-header">
          <p className="section-label">HOW WE MAKE IT</p>
          <h2 className="section-title">Rug Creation Process</h2>
          <div className="divider center" />
          <p className="section-desc" style={{ maxWidth: 580, margin: '0 auto' }}>
            Every rug passes through 12 meticulous steps — from raw wool to a finished
            masterpiece ready to adorn your home.
          </p>
        </div>

        {/* ── Desktop snake layout ── */}
        <div className="rp-desktop">

          {/* Row 1: 1 → 2 → 3 → 4 */}
          <div className="rp-row">
            {row1.map((s, i) => (
              <React.Fragment key={s.id}>
                <StepCard {...s} />
                {i < 3 && <div className="rp-arr"><i className="fa-solid fa-arrow-right" /></div>}
              </React.Fragment>
            ))}
          </div>

          {/* Turn: down arrow aligned to column 7 (step 4 → step 5) */}
          <div className="rp-turn">
            <div className="rp-turn-arrow rp-turn--right">
              <i className="fa-solid fa-arrow-down" />
            </div>
          </div>

          {/* Row 2: 8 ← 7 ← 6 ← 5  (step 5 is rightmost, flow goes right→left) */}
          <div className="rp-row">
            {row2.map((s, i) => (
              <React.Fragment key={s.id}>
                <StepCard {...s} />
                {i < 3 && <div className="rp-arr"><i className="fa-solid fa-arrow-left" /></div>}
              </React.Fragment>
            ))}
          </div>

          {/* Turn: down arrow aligned to column 1 (step 8 → step 9) */}
          <div className="rp-turn">
            <div className="rp-turn-arrow rp-turn--left">
              <i className="fa-solid fa-arrow-down" />
            </div>
          </div>

          {/* Row 3: 9 → 10 → 11 → 12 */}
          <div className="rp-row">
            {row3.map((s, i) => (
              <React.Fragment key={s.id}>
                <StepCard {...s} />
                {i < 3 && <div className="rp-arr"><i className="fa-solid fa-arrow-right" /></div>}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* ── Mobile: all 12 steps in order ── */}
        <div className="rp-mobile">
          {STEPS.map((s) => <StepCard key={s.id} {...s} />)}
        </div>

      </div>

      <style>{`
        .rp-section {
          background: linear-gradient(180deg, #faf6f0 0%, #f5ede0 100%);
          padding: 88px 0;
        }
        .rp-header {
          text-align: center;
          margin-bottom: 56px;
        }

        /* ── Desktop snake ── */
        .rp-desktop { display: block; }
        .rp-mobile  { display: none; }

        /* Each row: 7-col grid  [step] [arrow] [step] [arrow] [step] [arrow] [step] */
        .rp-row {
          display: grid;
          grid-template-columns: 1fr 44px 1fr 44px 1fr 44px 1fr;
          align-items: center;
        }

        /* Step card */
        .rp-step {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 22px 10px 18px;
          background: #fff;
          border-radius: 14px;
          border: 1.5px solid #ecdec8;
          box-shadow: 0 2px 10px rgba(139,26,26,0.05);
          transition: transform 0.22s, box-shadow 0.22s, border-color 0.22s;
        }
        .rp-step:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 28px rgba(139,26,26,0.12);
          border-color: #C9A050;
        }

        /* Icon ring */
        .rp-icon-wrap {
          position: relative;
          width: 64px;
          height: 64px;
          margin-bottom: 12px;
          background: linear-gradient(135deg, #fdf3e3, #fae8c8);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px solid #e8d5b7;
        }
        .rp-icon-wrap i { font-size: 1.35rem; color: #8B1A1A; }
        .rp-badge {
          position: absolute;
          top: -5px; right: -5px;
          width: 21px; height: 21px;
          background: #8B1A1A;
          color: #fff;
          border-radius: 50%;
          font-size: 0.62rem;
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px solid #fff;
        }
        .rp-step-title {
          font-family: 'Playfair Display', serif;
          font-size: 0.85rem;
          font-weight: 700;
          color: #1A1209;
          margin-bottom: 5px;
        }
        .rp-step-desc {
          font-size: 0.72rem;
          color: #7a6a58;
          line-height: 1.45;
        }

        /* Horizontal arrows between steps in a row */
        .rp-arr {
          display: flex;
          align-items: center;
          justify-content: center;
          color: #C9A050;
          font-size: 1rem;
        }

        /* Turn connector between rows — uses same 7-col grid so arrow stays pixel-aligned */
        .rp-turn {
          display: grid;
          grid-template-columns: 1fr 44px 1fr 44px 1fr 44px 1fr;
          height: 48px;
          align-items: center;
        }
        .rp-turn-arrow {
          display: flex;
          align-items: center;
          justify-content: center;
          color: #C9A050;
          font-size: 1.1rem;
        }
        /* right turn: arrow sits in grid column 7 (below step 4 / above step 5) */
        .rp-turn--right { grid-column: 7; }
        /* left turn: arrow sits in grid column 1 (below step 8 / above step 9) */
        .rp-turn--left  { grid-column: 1; }

        /* ── Mobile: flat 2-col grid in step order ── */
        @media (max-width: 768px) {
          .rp-desktop { display: none; }
          .rp-mobile  {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 14px;
          }
          .rp-step { padding: 18px 10px 14px; }
          .rp-icon-wrap { width: 56px; height: 56px; }
          .rp-icon-wrap i { font-size: 1.15rem; }
        }
        @media (max-width: 420px) {
          .rp-mobile { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  )
}

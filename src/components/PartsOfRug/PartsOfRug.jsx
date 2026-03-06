import React, { useState } from 'react'

const parts = [
  {
    id: 'fringe',
    label: 'Fringe',
    desc: 'Twisted or knotted tassels at each end, formed from the warp threads of the rug.',
    style: { top: '88%', left: '50%', transform: 'translateX(-50%)' },
    dot:   { top: '93%', left: '50%' },
  },
  {
    id: 'guard-border',
    label: 'Guard Border',
    desc: 'Narrow inner stripe running parallel to the main border, framing the central field.',
    style: { top: '10%', left: '78%' },
    dot:   { top: '18%', left: '65%' },
  },
  {
    id: 'border',
    label: 'Main Border',
    desc: 'The principal decorative frame surrounding the field, usually containing the main pattern motif.',
    style: { top: '30%', left: '82%' },
    dot:   { top: '36%', left: '72%' },
  },
  {
    id: 'spandrel',
    label: 'Spandrel',
    desc: 'Corner decorative motif that bridges the medallion with the border design.',
    style: { top: '52%', left: '78%' },
    dot:   { top: '55%', left: '68%' },
  },
  {
    id: 'field',
    label: 'Field / Pile',
    desc: 'The main central area of the rug — where the primary motifs and patterns live.',
    style: { top: '38%', left: '-2%', transform: 'translateX(-100%)' },
    dot:   { top: '44%', left: '32%' },
  },
]

export default function PartsOfRug() {
  const [active, setActive] = useState(null)

  return (
    <section className="parts-section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <p className="section-label">ANATOMY</p>
          <h2 className="section-title">Parts of the Rug</h2>
          <div className="divider center" />
          <p className="section-desc" style={{ maxWidth: 560, margin: '0 auto' }}>
            Understanding each component of a handcrafted rug helps you appreciate the artistry
            and skill woven into every piece.
          </p>
        </div>

        <div className="parts-layout">
          {/* Rug Image with annotation dots */}
          <div className="parts-img-wrap">
            <img
              src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&q=80"
              alt="Parts of a rug diagram"
              className="parts-img"
            />

            {/* Dot markers */}
            {parts.map((p) => (
              <button
                key={p.id}
                className={`parts-dot${active === p.id ? ' active' : ''}`}
                style={{ top: p.dot.top, left: p.dot.left }}
                onClick={() => setActive(active === p.id ? null : p.id)}
                aria-label={`Show ${p.label}`}
              >
                <span />
              </button>
            ))}
          </div>

          {/* Labels / Cards */}
          <div className="parts-cards">
            {parts.map((p) => (
              <button
                key={p.id}
                className={`parts-card${active === p.id ? ' active' : ''}`}
                onClick={() => setActive(active === p.id ? null : p.id)}
              >
                <div className="parts-card-num">
                  <i className="fa-solid fa-circle-dot" />
                </div>
                <div>
                  <strong className="parts-card-title">{p.label}</strong>
                  {active === p.id && (
                    <p className="parts-card-desc">{p.desc}</p>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .parts-section {
          background: #fff;
          padding: 80px 0;
        }
        .parts-layout {
          display: grid;
          grid-template-columns: 1fr 340px;
          gap: 40px;
          align-items: start;
        }
        .parts-img-wrap {
          position: relative;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 8px 32px rgba(0,0,0,0.12);
        }
        .parts-img {
          width: 100%;
          display: block;
          object-fit: cover;
          aspect-ratio: 4/3;
        }

        /* Annotation dots */
        .parts-dot {
          position: absolute;
          width: 22px;
          height: 22px;
          background: transparent;
          border: none;
          padding: 0;
          cursor: pointer;
          transform: translate(-50%, -50%);
        }
        .parts-dot span {
          display: block;
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: #C9A050;
          border: 3px solid #fff;
          box-shadow: 0 2px 8px rgba(0,0,0,0.3);
          transition: transform 0.2s ease, background 0.2s ease;
          position: absolute;
          top: 50%; left: 50%;
          transform: translate(-50%, -50%);
        }
        .parts-dot.active span,
        .parts-dot:hover span {
          background: #8B1A1A;
          transform: translate(-50%, -50%) scale(1.3);
        }
        .parts-dot::after {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: 50%;
          background: rgba(201, 160, 80, 0.3);
          animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 0.7; }
          50%       { transform: scale(1.8); opacity: 0; }
        }

        /* Side cards */
        .parts-cards {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .parts-card {
          display: flex;
          align-items: flex-start;
          gap: 14px;
          background: #faf6f0;
          border: 2px solid #e8dfd0;
          border-radius: 10px;
          padding: 14px 16px;
          text-align: left;
          cursor: pointer;
          transition: border-color 0.2s ease, background 0.2s ease;
          width: 100%;
        }
        .parts-card:hover, .parts-card.active {
          border-color: #C9A050;
          background: #fff8ec;
        }
        .parts-card-num {
          color: #C9A050;
          font-size: 1.1rem;
          flex-shrink: 0;
          padding-top: 2px;
        }
        .parts-card.active .parts-card-num { color: #8B1A1A; }
        .parts-card-title {
          display: block;
          font-weight: 700;
          color: #1A1209;
          font-size: 0.92rem;
        }
        .parts-card-desc {
          margin-top: 6px;
          font-size: 0.82rem;
          color: #5a4e43;
          line-height: 1.5;
        }

        /* Responsive */
        @media (max-width: 860px) {
          .parts-layout { grid-template-columns: 1fr; }
          .parts-cards { display: grid; grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 480px) {
          .parts-cards { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  )
}

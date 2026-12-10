import Breadcrumb from '../components/Breadcrumb'
import { scientists } from '../data/scientists'
import { useState } from 'react'

export default function Scientists() {
  const [active, setActive] = useState(scientists[0].id)
  const s = scientists.find((x) => x.id === active) ?? scientists[0]

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <Breadcrumb items={[{ label: '科学家的故事' }]} />
          <span className="eyebrow">🧑‍🔬 科学家的故事</span>
          <h1>认识发现人体秘密的科学家</h1>
          <p>人体的秘密，是一代代科学家通过观察、实验和思考揭开的。认识这些了不起的探索者！</p>
        </div>
      </div>
      <section className="section">
        <div className="container">
          <div className="tab-bar">
            {scientists.map((x) => <button key={x.id} className={`tab-btn${active === x.id ? ' active' : ''}`} onClick={() => setActive(x.id)}>{x.emoji} {x.name}</button>)}
          </div>
          <div className="map-layout">
            <div className="card" style={{ textAlign: 'center', background: `linear-gradient(135deg, ${s.color}22, #fff)` }}>
              <div style={{ fontSize: 140, margin: '40px 0' }}>{s.emoji}</div>
              <h2 style={{ fontSize: 28 }}>{s.name}</h2>
              <div style={{ color: s.color, fontWeight: 800 }}>{s.years}</div>
              <div className="badge-chip" style={{ marginTop: 10 }}>{s.field}</div>
            </div>
            <div className="card" key={s.id} style={{ animation: 'fadeUp 0.4s ease' }}>
              <h2 style={{ fontSize: 26, marginBottom: 16 }}>{s.name}的故事</h2>
              <p style={{ color: 'var(--ink-2)', fontSize: 17, lineHeight: 1.9, marginBottom: 24 }}>{s.story}</p>
              <div className="fact-box">
                <div className="label">💡 重要发现</div>
                <p style={{ fontWeight: 800, fontSize: 18 }}>{s.discovery}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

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
          <div className="hero-kicker-row">
            <span className="hero-emoji">🧑‍🔬</span>
            <span className="eyebrow">科学家的故事 · SCIENTISTS</span>
          </div>
          <h1>认识发现人体秘密的科学家</h1>
          <p>人体的秘密，是一代代科学家通过观察、实验和思考揭开的。认识这些了不起的探索者！</p>
        </div>
      </div>
      <section className="section">
        <div className="container">
          <div className="sec-head">
            <div>
              <div className="kicker">SCIENTIST FILES / {scientists.length}</div>
              <h2>人体探索者档案</h2>
            </div>
            <div className="side">点击名字切换</div>
          </div>
          <div className="tab-bar" style={{ margin: '22px 0 26px' }}>
            {scientists.map((x) => <button key={x.id} className={`tab-btn${active === x.id ? ' active' : ''}`} onClick={() => setActive(x.id)}>{x.emoji} {x.name}</button>)}
          </div>
          <div className="map-layout">
            <div className="card sci-portrait" style={{ borderTop: `8px solid ${s.color}` }}>
              <div className="sci-glyph">{s.emoji}</div>
              <h2>{s.name}</h2>
              <div className="sci-years" style={{ color: s.color }}>{s.years}</div>
              <span className="badge-chip">{s.field}</span>
            </div>
            <div className="card sci-story" key={s.id} style={{ animation: 'fadeUp 0.4s ease' }}>
              <h2>{s.name}的故事</h2>
              <p>{s.story}</p>
              <div className="fact-box">
                <div className="label">💡 重要发现</div>
                <p style={{ fontWeight: 800, fontSize: 17 }}>{s.discovery}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

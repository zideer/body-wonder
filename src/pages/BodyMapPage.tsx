import { useState } from 'react'
import { Link } from 'react-router-dom'
import Breadcrumb from '../components/Breadcrumb'
import BodyMapSVG from '../components/BodyMapSVG'
import Figure from '../components/Figure'
import { organs, getOrgan } from '../data/organs'
import { articles } from '../data/articles'
import { IMAGES_READY, imageByKey, organImageKey } from '../data/images'

const organTopic: Record<string, string> = {
  brain: 'brain-nervous', eyes: 'senses', thyroid: 'super-organs', lungs: 'respiratory',
  heart: 'heart-blood', liver: 'super-organs', stomach: 'digestive', gallbladder: 'super-organs',
  spleen: 'immune', pancreas: 'super-organs', kidneys: 'super-organs',
  intestines: 'digestive', bladder: 'super-organs', muscles: 'skeletal-muscle', bones: 'skeletal-muscle',
}

export default function BodyMapPage() {
  const [selected, setSelected] = useState<string>('heart')
  const organ = getOrgan(selected) ?? organs[0]
  const related = [
    ...articles.filter((a) => a.topicId === organTopic[organ.id]),
    ...articles.filter((a) => a.title.includes(organ.name) && a.topicId !== organTopic[organ.id]),
  ].filter((a, i, arr) => arr.findIndex((x) => x.id === a.id) === i).slice(0, 3)
  const organImg = imageByKey(organImageKey[organ.id] ?? '')

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <Breadcrumb items={[{ label: '人体探索地图' }]} />
          <div className="hero-kicker-row">
            <span className="hero-emoji">🗺️</span>
            <span className="eyebrow">人体探索地图 · ORGAN ATLAS</span>
          </div>
          <h1>可点击的人体探索地图</h1>
          <p>点击身体上的器官，查看它的位置、功能、工作原理和有趣的冷知识。一起认识身体里的每个英雄！</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="sec-head">
            <div>
              <div className="kicker">ORGAN ATLAS / {String(organs.length).padStart(2, '0')}</div>
              <h2>器官档案</h2>
            </div>
            <div className="side">点击圆点选择</div>
          </div>
          <div className="map-layout" style={{ marginTop: 28 }}>
            <div className="body-map-wrap">
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center', marginBottom: 16 }}>
                {organs.map((o) => (
                  <button
                    key={o.id}
                    className={`tab-btn${selected === o.id ? ' active' : ''}`}
                    onClick={() => setSelected(o.id)}
                  >
                    {o.name}
                  </button>
                ))}
              </div>
              <BodyMapSVG activeId={selected} onSelect={setSelected} />
              <p style={{ textAlign: 'center', color: 'var(--muted)', fontSize: 13, marginTop: 12 }}>👆 点击图中的彩色圆点，查看器官介绍</p>
            </div>

            <div className="organ-panel" key={organ.id} style={{ animation: 'fadeUp 0.4s ease' }}>
              <div className="organ-header">
                <div className="badge" style={{ background: organ.color }}>{organ.name[0]}</div>
                <div>
                  <h2>{organ.name}</h2>
                  <div className="en">{organ.englishName} · {organ.system}</div>
                </div>
              </div>

              {IMAGES_READY && organImg && (
                <Figure asset={organImg} className="organ-figure" showCaption={false} />
              )}

              <div className="organ-section">
                <h4>📍 位置</h4>
                <p>{organ.location}</p>
              </div>
              <div className="organ-section">
                <h4>⚙️ 主要功能</h4>
                <ul>{organ.functions.map((f, i) => <li key={i}>{f}</li>)}</ul>
              </div>
              <div className="organ-section">
                <h4>🔍 工作原理</h4>
                <p>{organ.howItWorks}</p>
              </div>
              <div className="organ-section">
                <h4>🔗 与其他器官的关系</h4>
                <div className="organ-tags">{organ.relations.map((r, i) => <span key={i}>{r}</span>)}</div>
              </div>
              <div className="fact-box" style={{ marginBottom: 20 }}>
                <div className="label">✨ 冷知识</div>
                <p>{organ.funFact}</p>
              </div>
              {related.length > 0 && (
                <div className="organ-section">
                  <h4>📚 相关知识文章</h4>
                  <div className="related-links">
                    {related.map((a) => <Link key={a.id} to={`/article/${a.id}`}>{a.emoji} {a.title} →</Link>)}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

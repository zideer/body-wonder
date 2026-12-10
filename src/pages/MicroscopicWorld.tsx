import { useState } from 'react'
import Breadcrumb from '../components/Breadcrumb'

const items = [
  { id: 'cell', name: '细胞', emoji: '🫧', size: '10–30 微米', color: '#5AC8FA',
    intro: '细胞是生命的基本单位。人体大约有 37 万亿个细胞，它们分工合作，构成我们的身体。',
    facts: ['大多数细胞需要显微镜才能看到', '细胞里有细胞核、细胞质等结构', '不同类型的细胞有不同的形状和功能'] },
  { id: 'rbc', name: '红细胞', emoji: '🔴', size: '约 7–8 微米', color: '#FF5C5C',
    intro: '红细胞呈双凹圆盘状，像一个个小小的“甜甜圈”（但没有洞）。它们负责把氧气送到全身。',
    facts: ['含有血红蛋白，所以呈红色', '没有细胞核，能装更多血红蛋白', '寿命约 120 天'] },
  { id: 'wbc', name: '白细胞', emoji: '⚔️', size: '10–20 微米', color: '#30D158',
    intro: '白细胞是免疫系统的士兵，能吞噬细菌、产生抗体，保护身体免受病原体侵害。',
    facts: ['有多种类型，功能各不相同', '感染时数量会增多', '能变形穿过血管壁'] },
  { id: 'bacteria', name: '细菌', emoji: '🦠', size: '1–5 微米', color: '#F59E0B',
    intro: '细菌是单细胞微生物，有细胞结构，能独立生活。大多数细菌无害，甚至有益。',
    facts: ['肠道菌群帮助我们消化', '细菌可以分裂繁殖', '抗生素可以杀死致病细菌'] },
  { id: 'virus', name: '病毒', emoji: '☣️', size: '20–300 纳米', color: '#BF5AF2',
    intro: '病毒不是真正的细胞，必须进入宿主细胞才能复制。它们比细菌小得多。',
    facts: ['需要电子显微镜才能看到', '抗生素对病毒无效', '疫苗能帮助预防病毒感染'] },
  { id: 'dna', name: 'DNA', emoji: '🧬', size: '直径约 2 纳米', color: '#0A84FF',
    intro: 'DNA 是遗传信息的载体，呈双螺旋结构。它像一本用四个字母写成的生命之书。',
    facts: ['一个细胞里的 DNA 展开约 2 米长', '由 A、T、C、G 四种碱基组成', '基因是 DNA 上有功能的片段'] },
  { id: 'platelet', name: '血小板', emoji: '🩸', size: '2–4 微米', color: '#FF9F0A',
    intro: '血小板不是完整的细胞，而是细胞碎片。当血管破损时，它们会聚集止血。',
    facts: ['由骨髓中的巨核细胞产生', '寿命约 7–10 天', '能释放凝血因子'] },
  { id: 'neuron', name: '神经元', emoji: '⚡', size: '细胞体约 10–25 微米', color: '#A78BFA',
    intro: '神经元是神经系统的基本单位，能传递电信号。有些神经元的轴突可长达 1 米。',
    facts: ['人脑约有 860 亿个神经元', '通过突触传递信息', '信号速度可达每秒 120 米'] },
]

export default function MicroscopicWorld() {
  const [active, setActive] = useState(items[0].id)
  const item = items.find((i) => i.id === active) ?? items[0]

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <Breadcrumb items={[{ label: '显微镜下的世界' }]} />
          <div className="hero-kicker-row">
            <span className="hero-emoji">🔬</span>
            <span className="eyebrow">显微镜下的世界 · MICRO ZOO</span>
          </div>
          <h1>看不见的奇妙微观世界</h1>
          <p>我们的身体里住着无数肉眼看不见的小家伙。走进显微镜下，认识细胞、细菌、病毒和 DNA。</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="sec-head">
            <div>
              <div className="kicker">MICRO ZOO / {String(items.length).padStart(2, '0')}</div>
              <h2>显微观察标本</h2>
            </div>
            <div className="side">点击标签切换</div>
          </div>
          <div className="tab-bar" style={{ margin: '22px 0 26px' }}>
            {items.map((i) => <button key={i.id} className={`tab-btn${active === i.id ? ' active' : ''}`} onClick={() => setActive(i.id)}>{i.emoji} {i.name}</button>)}
          </div>
          <div className="map-layout">
            <div className="card micro-portrait" style={{ borderTop: `8px solid ${item.color}` }}>
              <div className="micro-glyph float">{item.emoji}</div>
              <h2>{item.name}</h2>
              <div className="badge-chip" style={{ marginTop: 12 }}>📏 {item.size}</div>
            </div>
            <div className="card micro-detail" key={item.id} style={{ animation: 'fadeUp 0.4s ease' }}>
              <h2>{item.emoji} 认识{item.name}</h2>
              <p>{item.intro}</p>
              <h4>✨ 你知道吗？</h4>
              <ul style={{ paddingLeft: 20 }}>
                {item.facts.map((f, i) => <li key={i}>{f}</li>)}
              </ul>
              <div className="info-box" style={{ marginTop: 24 }}>
                <strong>🔬 观察工具</strong>
                <p style={{ marginTop: 6 }}>细胞、细菌等需要光学显微镜观察；病毒和 DNA 的精细结构需要电子显微镜才能看清。</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

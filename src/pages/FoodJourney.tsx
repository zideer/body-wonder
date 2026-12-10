import { useState } from 'react'
import { Link } from 'react-router-dom'
import Breadcrumb from '../components/Breadcrumb'

interface Stop { id: string; name: string; emoji: string; char: string; time: string; title: string; story: string; fact: string; color: string }

const stops: Stop[] = [
  { id: 'mouth', name: '嘴巴', emoji: '👄', char: '😋', time: '0 分钟', title: '旅程开始：嘴巴', color: '#FF6B9D',
    story: '“你好！我是小苹果块！”你被牙齿切成小小的碎片，舌头把你和唾液搅拌在一起。唾液里的淀粉酶已经开始工作了。',
    fact: '成人有 32 颗恒牙，唾液每天分泌约 1–1.5 升。' },
  { id: 'esophagus', name: '食道', emoji: '🛤️', char: '🛝', time: '几秒钟', title: '滑梯：食道', color: '#F59E0B',
    story: '舌头把你推到食道入口。食道的肌肉像波浪一样依次收缩，把你慢慢推向胃——即使倒立也能做到！',
    fact: '这叫“蠕动”，食道长约 25 厘米。' },
  { id: 'stomach', name: '胃', emoji: '🫃', char: '🌀', time: '2–4 小时', title: '搅拌机：胃', color: '#FF9F0A',
    story: '“欢迎来到搅拌车间！”胃壁不停收缩，把你和胃酸、胃蛋白酶混合。强酸和酶把食物分解成更小的碎片，你变成了糊状的食糜。',
    fact: '胃酸 pH 约 1.5–3.5，胃黏液保护胃壁不被消化。' },
  { id: 'duodenum', name: '十二指肠', emoji: '🧪', char: '⚗️', time: '约 1 小时', title: '化学车间：十二指肠', color: '#10B981',
    story: '你进入小肠第一段。肝脏的胆汁和胰腺的胰液加入进来，把脂肪乳化、把糖和蛋白质进一步分解。现在，营养终于可以被吸收了！',
    fact: '胆汁由肝脏制造、胆囊储存；胰液含有多种消化酶。' },
  { id: 'small', name: '小肠', emoji: '🌀', char: '✨', time: '3–5 小时', title: '营养超市：小肠', color: '#0A84FF',
    story: '小肠内壁布满绒毛和微绒毛，像一片巨大的“吸收森林”。你的糖分、维生素和氨基酸被吸收进血液，送往全身。你身体的一部分，现在成了身体的一部分！',
    fact: '小肠长约 5–7 米，吸收面积可达 200 平方米以上。' },
  { id: 'large', name: '大肠', emoji: '🧻', char: '💧', time: '10–24 小时', title: '回收站：大肠', color: '#84CC16',
    story: '剩下的残渣进入大肠。这里回收水分和电解质，肠道菌群帮忙发酵。你慢慢变稠，准备离开这段奇妙的旅程。',
    fact: '大肠内有数以万亿计的肠道菌群。' },
  { id: 'exit', name: '终点', emoji: '🏁', char: '👋', time: '24–72 小时', title: '旅程终点', color: '#94A3B8',
    story: '你变成了粪便，储存在直肠。当身体准备好，你通过肛门离开身体。你的营养留在了身体里，帮助孩子长大、跑跳、思考——这段旅程圆满完成！',
    fact: '完整消化过程通常需要 24–72 小时。' },
]

export default function FoodJourney() {
  const [idx, setIdx] = useState(0)
  const s = stops[idx]

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <Breadcrumb items={[{ label: '主题馆', to: '/topics' }, { label: '消化系统', to: '/topic/digestive' }, { label: '食物旅行记' }]} />
          <div className="hero-kicker-row">
            <span className="hero-emoji">🍎</span>
            <span className="eyebrow">食物旅行记 · THE JOURNEY</span>
          </div>
          <h1>食物在人体内的旅行</h1>
          <p>假设你刚吃下一口苹果。跟着这颗小小的苹果块，走完从嘴巴到肠道的奇妙冒险吧！</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="sec-head">
            <div>
              <div className="kicker">THE JOURNEY / {String(stops.length).padStart(2, '0')} STOPS</div>
              <h2>从嘴巴到终点</h2>
            </div>
            <div className="side">约 24 – 72 小时</div>
          </div>
          <div className="journey-track" style={{ marginTop: 24 }}>
            {stops.map((stop, i) => (
              <button key={stop.id} className={`journey-stop${i === idx ? ' active' : ''}`} onClick={() => setIdx(i)}>
                {stop.emoji} {stop.name}
              </button>
            ))}
          </div>

          <div className="journey-scene" key={s.id} style={{ animation: 'fadeUp 0.4s ease' }}>
            <span className="badge-chip">⏱ 旅行时间：{s.time}</span>
            <div className="journey-character">{s.char}</div>
            <h2 style={{ color: s.color }}>{s.title}</h2>
            <p>{s.story}</p>
            <div className="fact-box" style={{ maxWidth: 560, margin: '0 auto' }}>
              <div className="label">🔬 科学小档案</div>
              <p style={{ fontWeight: 700 }}>{s.fact}</p>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 28 }}>
              <button className="btn btn-outline btn-sm" disabled={idx === 0} onClick={() => setIdx(idx - 1)}>← 上一站</button>
              <button className="btn btn-primary btn-sm" disabled={idx === stops.length - 1} onClick={() => setIdx(idx + 1)}>下一站 →</button>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: 24 }}>
            <Link to="/topic/digestive" className="btn btn-outline">返回消化系统主题馆</Link>
          </div>
        </div>
      </section>
    </>
  )
}

import { useState } from 'react'
import Breadcrumb from '../components/Breadcrumb'

interface Stage { week: number; title: string; emoji: string; size: string; changes: string[]; fact: string; phase: string }

const stages: Stage[] = [
  { week: 1, title: '准备开始', emoji: '🌱', size: '还看不到', phase: '孕早期', changes: ['医学上从末次月经第一天算起', '身体正在为排卵做准备', '此时还没有受精'], fact: '孕周从末次月经算起，所以第 1–2 周宝宝其实还没形成。' },
  { week: 2, title: '受精发生', emoji: '✨', size: '针尖大小', phase: '孕早期', changes: ['精子和卵子相遇形成受精卵', '遗传物质组合完成', '受精卵开始细胞分裂'], fact: '受精通常发生在末次月经后约 2 周。' },
  { week: 3, title: '着床', emoji: '🧬', size: '约 0.2 毫米', phase: '孕早期', changes: ['受精卵分裂成细胞团', '细胞团植入子宫内膜', '开始分泌 hCG 激素'], fact: '验孕棒检测的就是 hCG 激素。' },
  { week: 4, title: '三层结构形成', emoji: '🥚', size: '约 1 毫米', phase: '孕早期', changes: ['形成外胚层、中胚层和内胚层', '神经管开始形成', '心脏开始发育'], fact: '此时胚胎只有一颗罂粟籽那么大。' },
  { week: 5, title: '心脏开始跳动', emoji: '💓', size: '约 2 毫米', phase: '孕早期', changes: ['心脏开始有节律地跳动', '脑和脊髓快速发育', '眼睛和耳朵的雏形出现'], fact: '心跳通常在孕 5–6 周可通过超声看到。' },
  { week: 6, title: '面部雏形', emoji: '👶', size: '约 4 毫米', phase: '孕早期', changes: ['眼睛、鼻孔和嘴巴开始形成', '手臂和腿的芽出现', '心跳变得规律'], fact: '这个阶段的胚胎叫“胚胎”，器官正在打基础。' },
  { week: 8, title: '小生命成形', emoji: '🐣', size: '约 3 厘米', phase: '孕早期', changes: ['主要器官基本形成', '手指和脚趾开始分开', '能做出微小动作'], fact: '孕 8 周左右，胚胎正式称为“胎儿”。' },
  { week: 10, title: '开始活动', emoji: '🤏', size: '约 5 厘米', phase: '孕早期', changes: ['手指能握拳', '脚趾和指甲形成', '脸部特征更清晰'], fact: '指纹大约在这个时期形成。' },
  { week: 12, title: '孕早期结束', emoji: '🌸', size: '约 7 厘米', phase: '孕早期', changes: ['器官基本发育完成', '可以分辨性别', '宝宝开始吞咽羊水'], fact: '孕早期是器官形成的关键期，需要特别保护。' },
  { week: 16, title: '能感受到胎动', emoji: '💃', size: '约 12 厘米', phase: '孕中期', changes: ['妈妈开始感到轻微胎动', '宝宝能做出表情', '头发开始生长'], fact: '第一次胎动常被形容为“蝴蝶轻拍”——轻轻的、不规律的。' },
  { week: 20, title: '一半旅程', emoji: '🎈', size: '约 25 厘米', phase: '孕中期', changes: ['胎动变得明显', '能听到声音', '皮肤变得不那么透明'], fact: '孕 20 周常进行大排畸超声检查。' },
  { week: 24, title: '肺部发育', emoji: '🫁', size: '约 30 厘米', phase: '孕中期', changes: ['肺部血管发育', '宝宝会打嗝', '眼睛能睁开'], fact: '此时出生的早产儿在有专业监护下已有存活可能。' },
  { week: 28, title: '进入孕晚期', emoji: '🌙', size: '约 37 厘米', phase: '孕晚期', changes: ['大脑快速发育', '能辨认妈妈的声音', '体重明显增加'], fact: '宝宝开始为出生储存脂肪。' },
  { week: 32, title: '准备就绪', emoji: '📈', size: '约 42 厘米', phase: '孕晚期', changes: ['免疫系统发育', '骨骼逐渐变硬', '胎动有力'], fact: '宝宝现在大约 1.7–2.1 千克。' },
  { week: 36, title: '接近足月', emoji: '🏠', size: '约 47 厘米', phase: '孕晚期', changes: ['宝宝转为头朝下的姿势', '肺部接近成熟', '继续增加体重'], fact: '宝宝通常会在出生前转为头位。' },
  { week: 40, title: '欢迎来到世界', emoji: '👶', size: '约 50 厘米', phase: '足月', changes: ['各器官准备就绪', '宝宝准备好出生', '第一声啼哭即将响起'], fact: '只有约 5% 的宝宝在预产当天出生，前后几周都正常。' },
]

export default function EmbryoTimeline() {
  const [weekIdx, setWeekIdx] = useState(7)
  const s = stages[weekIdx]

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <Breadcrumb items={[{ label: '主题馆', to: '/topics' }, { label: '生命从哪里来？', to: '/topic/life-origin' }, { label: '成长时间轴' }]} />
          <div className="hero-kicker-row">
            <span className="hero-emoji">🤰</span>
            <span className="eyebrow">成长时间轴 · GROWTH TIMELINE</span>
          </div>
          <h1>宝宝在妈妈肚子里的成长时间轴</h1>
          <p>选择一个孕周，看看宝宝如何从一个小细胞，一步步长成准备好见面小生命。</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="sec-head">
            <div>
              <div className="kicker">WEEK BY WEEK / {stages.length}</div>
              <h2>选择一个孕周</h2>
            </div>
            <div className="side">孕 1 – 40 周</div>
          </div>

          <div className="info-box" style={{ margin: '24px 0 0' }}>
            <strong>📌 重要说明</strong>
            <p style={{ marginTop: 6 }}>医学上的孕周通常从<strong>末次月经第一天</strong>开始计算，比受精时间早约 2 周。因此“孕 4 周”时，宝宝实际发育约 2 周。本时间轴采用医学孕周标准。</p>
          </div>

          <div className="timeline-track">
            {stages.map((stage, i) => (
              <button key={stage.week} className={`timeline-week${i === weekIdx ? ' active' : ''}`} onClick={() => setWeekIdx(i)}>
                第 {stage.week} 周
              </button>
            ))}
          </div>

          <div className="timeline-display" key={s.week} style={{ animation: 'fadeUp 0.4s ease' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
              <span className="badge-chip">{s.phase}</span>
              <span style={{ fontWeight: 900, letterSpacing: '0.08em', color: 'var(--primary)' }}>孕 {s.week} 周</span>
            </div>
            <div className="timeline-emoji">{s.emoji}</div>
            <div className="timeline-info">
              <h2 style={{ textAlign: 'center' }}>{s.title}</h2>
              <div className="timeline-size">身长 {s.size}</div>
              <h4>✨ 这一周的变化</h4>
              <ul style={{ paddingLeft: 20 }}>
                {s.changes.map((c, i) => <li key={i}>{c}</li>)}
              </ul>
              <div className="fact-box" style={{ marginTop: 20 }}>
                <div className="label">💡 科学小知识</div>
                <p>{s.fact}</p>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 28, gap: 12 }}>
              <button className="btn btn-outline btn-sm" disabled={weekIdx === 0} onClick={() => setWeekIdx(weekIdx - 1)}>← 上一周</button>
              <button className="btn btn-primary btn-sm" disabled={weekIdx === stages.length - 1} onClick={() => setWeekIdx(weekIdx + 1)}>下一周 →</button>
            </div>
          </div>

          <p className="page-note">
            本内容采用科学、适龄的教育方式呈现，参考资料：美国妇产科医师学会（ACOG）、NIH 儿童健康资料。
          </p>
        </div>
      </section>
    </>
  )
}

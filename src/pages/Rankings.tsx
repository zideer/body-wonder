import Breadcrumb from '../components/Breadcrumb'

const groups = [
  { title: '最大的器官', emoji: '🏆', color: '#0A84FF', items: [
    { name: '皮肤', value: '约 1.5–2 平方米', note: '覆盖全身，是人体最大的器官。' },
    { name: '肝脏', value: '约 1.2–1.5 千克', note: '最大的内脏器官。' },
    { name: '肺', value: '约 70 平方米肺泡面积', note: '展开面积惊人的呼吸器官。' },
  ] },
  { title: '最小的骨头', emoji: '🔍', color: '#10B981', items: [
    { name: '镫骨（耳朵）', value: '约 3 毫米', note: '人体最小的骨头，传导声音。' },
    { name: '砧骨', value: '约 7 毫米', note: '中耳的听小骨之一。' },
    { name: '锤骨', value: '约 8 毫米', note: '中耳的听小骨之一。' },
  ] },
  { title: '最强壮的肌肉', emoji: '💪', color: '#FF9F0A', items: [
    { name: '咬肌', value: '咬合力可达数十千克', note: '人体最有力的肌肉之一。' },
    { name: '股四头肌', value: '大腿有力的伸膝肌群', note: '帮助我们站立和奔跑。' },
    { name: '腓肠肌', value: '小腿“爆发力”来源', note: '跳跃和踮脚靠它。' },
  ] },
  { title: '最忙碌的器官', emoji: '⚡', color: '#FF5C5C', items: [
    { name: '心脏', value: '每天跳约 10 万次', note: '一生约跳 25–30 亿次。' },
    { name: '横膈膜', value: '一生收缩数十亿次', note: '主要呼吸肌，从不停歇。' },
    { name: '肾脏', value: '每天过滤 180 升血液', note: '不停净化血液。' },
  ] },
]

export default function Rankings() {
  return (
    <>
      <div className="page-hero">
        <div className="container">
          <Breadcrumb items={[{ label: '人体器官排行榜' }]} />
          <div className="hero-kicker-row">
            <span className="hero-emoji">🏆</span>
            <span className="eyebrow">人体器官排行榜 · RECORDS</span>
          </div>
          <h1>身体里的“之最”</h1>
          <p>最大、最小、最强、最忙碌……认识身体器官的“冠军们”！</p>
        </div>
      </div>
      <section className="section">
        <div className="container">
          <div className="sec-head">
            <div>
              <div className="kicker">BODY RECORDS / {String(groups.length).padStart(2, '0')}</div>
              <h2>身体记录保持者</h2>
            </div>
            <div className="side">前 3 名</div>
          </div>
          <div className="ranking-grid" style={{ marginTop: 28 }}>
            {groups.map((g) => (
              <div className="rank-card" key={g.title} style={{ borderTop: `6px solid ${g.color}` }}>
                <h2><span className="rank-dot" style={{ background: g.color }} />{g.title}</h2>
                <div className="rank-sub">{g.emoji} 冠军榜</div>
                {g.items.map((item, i) => (
                  <div className="rank-item" key={item.name}>
                    <div className="no">{i + 1}</div>
                    <div>
                      <h4>{item.name}</h4>
                      <div className="val" style={{ color: g.color }}>{item.value}</div>
                      <div className="note">{item.note}</div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

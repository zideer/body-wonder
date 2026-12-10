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
          <span className="eyebrow">🏆 人体器官排行榜</span>
          <h1>身体里的“之最”</h1>
          <p>最大、最小、最强、最忙碌……认识身体器官的“冠军们”！</p>
        </div>
      </div>
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 24 }}>
            {groups.map((g) => (
              <div className="card" key={g.title}>
                <h2 style={{ fontSize: 22, marginBottom: 16, color: g.color }}>{g.emoji} {g.title}</h2>
                {g.items.map((item, i) => (
                  <div key={item.name} style={{ display: 'flex', gap: 14, alignItems: 'center', padding: '14px 0', borderTop: i === 0 ? 'none' : '1px solid var(--line)' }}>
                    <div style={{ width: 36, height: 36, borderRadius: 12, background: `${g.color}22`, color: g.color, display: 'grid', placeItems: 'center', fontWeight: 900, flexShrink: 0 }}>{i + 1}</div>
                    <div>
                      <h4 style={{ fontSize: 16 }}>{item.name}</h4>
                      <div style={{ fontSize: 13, color: g.color, fontWeight: 800 }}>{item.value}</div>
                      <div style={{ fontSize: 12, color: 'var(--muted)' }}>{item.note}</div>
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

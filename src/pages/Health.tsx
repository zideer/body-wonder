import Breadcrumb from '../components/Breadcrumb'
import { healthTips } from '../data/health'

export default function Health() {
  return (
    <>
      <div className="page-hero">
        <div className="container">
          <Breadcrumb items={[{ label: '健康生活指南' }]} />
          <span className="eyebrow">💚 健康生活指南</span>
          <h1>好好照顾你的身体</h1>
          <p>了解身体后，更要好好爱护它。饮食、运动、卫生、睡眠和心理健康，都很重要。</p>
        </div>
      </div>
      <section className="section">
        <div className="container">
          <div className="feature-grid">
            {healthTips.map((t) => (
              <div className="card card-hover" key={t.id}>
                <div style={{ fontSize: 42, marginBottom: 8 }}>{t.emoji}</div>
                <span className="badge-chip" style={{ marginBottom: 12 }}>{t.category}</span>
                <h3 style={{ fontSize: 19, marginBottom: 8 }}>{t.title}</h3>
                <p style={{ color: 'var(--ink-2)', fontSize: 14, marginBottom: 16 }}>{t.content}</p>
                <div className="info-box" style={{ padding: 14 }}>
                  <strong style={{ fontSize: 13 }}>✅ 今天试试</strong>
                  <p style={{ fontSize: 13, marginTop: 4 }}>{t.action}</p>
                </div>
              </div>
            ))}
          </div>
          <p style={{ textAlign: 'center', color: 'var(--muted)', fontSize: 13, marginTop: 32 }}>
            健康提示仅供科普参考，如有健康问题请咨询医生或家长。
          </p>
        </div>
      </section>
    </>
  )
}

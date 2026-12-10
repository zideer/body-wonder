import Breadcrumb from '../components/Breadcrumb'
import { healthTips } from '../data/health'

export default function Health() {
  return (
    <>
      <div className="page-hero">
        <div className="container">
          <Breadcrumb items={[{ label: '健康生活指南' }]} />
          <div className="hero-kicker-row">
            <span className="hero-emoji">💚</span>
            <span className="eyebrow">健康生活指南 · HEALTH</span>
          </div>
          <h1>好好照顾你的身体</h1>
          <p>了解身体后，更要好好爱护它。饮食、运动、卫生、睡眠和心理健康，都很重要。</p>
        </div>
      </div>
      <section className="section">
        <div className="container">
          <div className="sec-head">
            <div>
              <div className="kicker">HEALTH NOTES / {healthTips.length}</div>
              <h2>照顾好身体的每一天</h2>
            </div>
            <div className="side">每天一个小行动</div>
          </div>
          <div className="feature-grid" style={{ marginTop: 28 }}>
            {healthTips.map((t) => (
              <div className="card card-hover note-card" key={t.id}>
                <div className="glyph">{t.emoji}</div>
                <span className="badge-chip">{t.category}</span>
                <h3>{t.title}</h3>
                <p>{t.content}</p>
                <div className="info-box">
                  <strong>✅ 今天试试</strong>
                  <p>{t.action}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="page-note">健康提示仅供科普参考，如有健康问题请咨询医生或家长。</p>
        </div>
      </section>
    </>
  )
}

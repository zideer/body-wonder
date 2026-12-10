import Breadcrumb from '../components/Breadcrumb'

const numbers = [
  { n: '37 万亿', label: '身体里的细胞', emoji: '🔬', desc: '人体大约由 37 万亿个细胞组成，它们分工合作，维持生命活动。' },
  { n: '206', label: '成年人的骨头', emoji: '🦴', desc: '成年人通常有 206 块骨头，婴儿出生时约有 300 块。' },
  { n: '10 万次', label: '心脏每天跳动', emoji: '❤️', desc: '心脏每天约跳动 10 万次，一生可跳 25 亿到 30 亿次。' },
  { n: '10 万公里', label: '血管总长度', emoji: '🛤️', desc: '全身血管首尾相连约 10 万公里，能绕地球两圈多。' },
  { n: '3 亿+', label: '肺泡数量', emoji: '🫁', desc: '两肺有 3 亿到 5 亿个肺泡，展开面积约 70 平方米。' },
  { n: '860 亿', label: '大脑神经元', emoji: '🧠', desc: '人脑约有 860 亿个神经元，形成极其复杂的网络。' },
  { n: '600+', label: '骨骼肌数量', emoji: '💪', desc: '人体有 600 多块骨骼肌，约占体重的 40%。' },
  { n: '5 升', label: '血液总量', emoji: '🩸', desc: '成年人体内约有 5 升血液，在血管中循环流动。' },
  { n: '32', label: '恒牙数量', emoji: '🦷', desc: '成年人通常有 32 颗恒牙，儿童有 20 颗乳牙。' },
  { n: '1.5–2 m²', label: '皮肤面积', emoji: '🛡️', desc: '皮肤是最大的器官，面积约 1.5–2 平方米。' },
  { n: '180 升', label: '肾脏每天过滤血液', emoji: '🚰', desc: '肾脏每天过滤约 180 升血液，只产生 1–2 升尿液。' },
  { n: '24–72 小时', label: '食物旅行时间', emoji: '🍎', desc: '一口食物从入口到排出，通常需要 24–72 小时。' },
]

export default function Numbers() {
  return (
    <>
      <div className="page-hero">
        <div className="container">
          <Breadcrumb items={[{ label: '人体数字博物馆' }]} />
          <div className="hero-kicker-row">
            <span className="hero-emoji">🔢</span>
            <span className="eyebrow">人体数字博物馆 · THE NUMBERS</span>
          </div>
          <h1>用数字认识你的身体</h1>
          <p>身体里藏着许多惊人的数字。这些数字，能让我们更直观地感受人体的神奇。</p>
        </div>
      </div>
      <section className="section">
        <div className="container">
          <div className="sec-head">
            <div>
              <div className="kicker">THE NUMBERS / {String(numbers.length).padStart(2, '0')}</div>
              <h2>身体数字档案</h2>
            </div>
            <div className="side">科学估算值</div>
          </div>
          <div className="num-museum" style={{ marginTop: 28 }}>
            {numbers.map((n) => (
              <div className="num-panel" key={n.label}>
                <span className="glyph" aria-hidden>{n.emoji}</span>
                <div className="value">{n.n}</div>
                <h3>{n.label}</h3>
                <p>{n.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import TopicCard from '../components/TopicCard'
import ArticleCard from '../components/ArticleCard'
import { topics } from '../data/topics'
import { articles } from '../data/articles'
import { dailyFact } from '../data/funFacts'
import { useProgress } from '../hooks/useProgress'

const bodyTalk = [
  { who: '心脏', emoji: '❤️', quote: '我每天都在努力工作！一天跳动约 10 万次，从不停歇。', color: '#FF5C5C' },
  { who: '大脑', emoji: '🧠', quote: '你看到的、想到的，都有我的参与！我里面住着 860 亿个神经元。', color: '#A78BFA' },
  { who: '胃', emoji: '🫃', quote: '吃进去的食物，就交给我处理吧！我会把它们搅拌成食糜。', color: '#F59E0B' },
  { who: '皮肤', emoji: '🛡️', quote: '我可是你身体最大的器官之一！我像盔甲一样保护着你。', color: '#F472B6' },
]

const roadmap = [
  { emoji: '🏠', title: '探索入口', desc: '从首页出发，选择你感兴趣的主题馆。' },
  { emoji: '📖', title: '阅读知识', desc: '阅读有趣的故事，认识身体的每个部分。' },
  { emoji: '🔬', title: '动手实验', desc: '在家做安全又好玩的科学小实验。' },
  { emoji: '🏆', title: '闯关拿徽章', desc: '回答问题，收集星星，解锁探险徽章。' },
]

const features = [
  { to: '/body-map', emoji: '🗺️', title: '可点击的人体地图', desc: '点一点心脏、肺、胃、大脑，看看它们在哪里、做什么。', grad: 'linear-gradient(135deg,#0A84FF,#5AC8FA)' },
  { to: '/timeline', emoji: '🤰', title: '生命成长时间轴', desc: '从受精卵到出生，按孕周看看宝宝如何一步步长大。', grad: 'linear-gradient(135deg,#FF6B9D,#FFB3C6)' },
  { to: '/journey', emoji: '🍎', title: '食物旅行记', desc: '跟着一口苹果，走完从嘴巴到肠道的奇妙旅程。', grad: 'linear-gradient(135deg,#F59E0B,#FFD60A)' },
]

export default function Home() {
  const fact = dailyFact()
  const { progress } = useProgress()
  const recommended = articles.slice(0, 3)

  return (
    <>
      <Hero />

      <section className="section" id="topics">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <span className="eyebrow">12 大探索主题馆</span>
            <h2 className="section-title">选择一个主题，开始探索</h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>从生命的诞生到身体的超级器官，每一馆都有 8 个知识章节等你发现。</p>
          </div>
          <div className="topic-grid">
            {topics.map((t) => <TopicCard key={t.id} topic={t} />)}
          </div>
          <div style={{ textAlign: 'center', marginTop: 32 }}>
            <Link to="/topics" className="btn btn-outline">查看全部主题馆 →</Link>
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 36 }}>
            <span className="eyebrow">💬 特别栏目</span>
            <h2 className="section-title">假如你的身体会说话</h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>听听身体里的重要成员，想对你说些什么。</p>
          </div>
          <div className="talk-grid">
            {bodyTalk.map((b) => (
              <div className="talk-card" key={b.who} style={{ borderTopColor: b.color }}>
                <span className="who-emoji">{b.emoji}</span>
                <div className="who" style={{ color: b.color }}>{b.who}说：</div>
                <div className="quote">“{b.quote}”</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="feature-grid">
            {features.map((f) => (
              <Link to={f.to} key={f.to} className="feature-card" style={{ background: f.grad }}>
                <div>
                  <div className="big-emoji">{f.emoji}</div>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </div>
                <div style={{ fontWeight: 800, marginTop: 20 }}>立即体验 →</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <div className="roadmap">
            {roadmap.map((r, i) => (
              <div className="roadmap-step" key={r.title}>
                <div className="step-num">{i + 1}</div>
                <div style={{ fontSize: 28, marginBottom: 8 }}>{r.emoji}</div>
                <h4>{r.title}</h4>
                <p>{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="map-layout">
            <div className="fact-box">
              <div className="label">🌟 今日人体冷知识</div>
              <div style={{ fontSize: 48, margin: '12px 0' }}>{fact.emoji}</div>
              <h3 style={{ fontSize: 24, marginBottom: 12 }}>{fact.question}</h3>
              <p style={{ color: 'var(--ink-2)', lineHeight: 1.8 }}>{fact.answer}</p>
              <div style={{ marginTop: 20 }}>
                <Link to="/fun-facts" className="btn btn-orange btn-sm">查看更多冷知识 →</Link>
              </div>
            </div>
            <div className="card">
              <div className="label" style={{ color: 'var(--primary)', fontWeight: 900, fontSize: 13, marginBottom: 12 }}>🧠 趣味人体知识问答</div>
              <h3 style={{ fontSize: 22, marginBottom: 12 }}>来测测你了解多少？</h3>
              <p style={{ color: 'var(--ink-2)', marginBottom: 20 }}>50+ 道趣味题目，答对就能收集星星和徽章。你已经拥有 <strong style={{ color: 'var(--primary)' }}>{progress.stars} ⭐</strong>！</p>
              <Link to="/quiz" className="btn btn-primary">开始知识闯关 →</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32, flexWrap: 'wrap', gap: 16 }}>
            <div>
              <span className="eyebrow">📚 推荐阅读</span>
              <h2 className="section-title">从这些故事开始</h2>
            </div>
            <Link to="/topics" className="btn btn-outline btn-sm">全部章节 →</Link>
          </div>
          <div className="article-grid">
            {recommended.map((a) => <ArticleCard key={a.id} article={a} topic={topics.find((t) => t.id === a.topicId)} />)}
          </div>
        </div>
      </section>
    </>
  )
}

import { Link, useParams } from 'react-router-dom'
import Breadcrumb from '../components/Breadcrumb'
import ArticleCard from '../components/ArticleCard'
import { getTopic } from '../data/topics'
import { getArticlesByTopic } from '../data/articles'
import { getQuizByTopic } from '../data/quizzes'
import NotFound from './NotFound'

const featureLinks: Record<string, { to: string; label: string; emoji: string }> = {
  'life-origin': { to: '/timeline', label: '打开成长时间轴', emoji: '🤰' },
  digestive: { to: '/journey', label: '体验食物旅行记', emoji: '🍎' },
  'super-organs': { to: '/body-map', label: '探索人体地图', emoji: '🗺️' },
}

export default function TopicDetail() {
  const { id } = useParams()
  const topic = getTopic(id ?? '')
  if (!topic) return <NotFound />

  const arts = getArticlesByTopic(topic.id)
  const quizCount = getQuizByTopic(topic.id).length
  const feature = featureLinks[topic.id]

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <Breadcrumb items={[{ label: '主题馆', to: '/topics' }, { label: topic.title }]} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 8 }}>
            <span className="hero-emoji">{topic.emoji}</span>
            <div>
              <span className="eyebrow">TOPIC {topic.number}</span>
              <h1 style={{ fontSize: 'clamp(30px,5vw,48px)' }}>{topic.title}</h1>
              <div style={{ fontSize: 18, color: topic.color, fontWeight: 800 }}>{topic.subtitle}</div>
            </div>
          </div>
          <p>{topic.description}</p>
          <div style={{ display: 'flex', gap: 12, marginTop: 20, flexWrap: 'wrap' }}>
            <span className="badge-chip">📖 {arts.length} 个章节</span>
            <span className="badge-chip">🧠 {quizCount} 道题目</span>
            {feature && <Link to={feature.to} className="btn btn-primary btn-sm">{feature.emoji} {feature.label}</Link>}
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="sec-head" style={{ marginBottom: 26 }}>
            <div>
              <div className="kicker">CHAPTERS / {arts.length}</div>
              <h2>知识章节</h2>
            </div>
            <div className="side">按顺序阅读</div>
          </div>
          <p className="section-subtitle" style={{ marginBottom: 32 }}>按照顺序阅读，一步步认识这个身体系统的秘密。</p>
          <div className="article-grid">
            {arts.map((a) => <ArticleCard key={a.id} article={a} topic={topic} />)}
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 className="section-title">读完啦？来闯关吧！</h2>
          <p className="section-subtitle" style={{ margin: '0 auto 24px' }}>回答这个主题的 {quizCount} 道题目，收集星星和徽章。</p>
          <Link to={`/quiz/${topic.id}`} className="btn btn-primary">🏆 开始主题闯关</Link>
        </div>
      </section>
    </>
  )
}

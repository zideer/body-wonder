import { Link } from 'react-router-dom'
import type { Article, Topic } from '../data/types'

const tints = ['#E8F4FF', '#F3E8FF', '#FFE9ED', '#E8F9EE', '#FFF4E0', '#E6F6FB']

export default function ArticleCard({ article, topic }: { article: Article; topic?: Topic }) {
  const tint = tints[article.chapterIndex % tints.length]
  return (
    <Link to={`/article/${article.id}`} className="card card-hover article-card">
      <div className="thumb" style={{ background: `linear-gradient(135deg, ${tint}, #fff)` }}>
        <span>{article.emoji}</span>
      </div>
      <div className="kicker">
        {topic ? `${topic.title} · 第 ${article.chapterIndex} 章` : `第 ${article.chapterIndex} 章`}
      </div>
      <h3>{article.title}</h3>
      <p className="excerpt">{article.lead}</p>
      <div className="meta">
        <span>⏱ {article.readMinutes} 分钟</span>
        <span>阅读 →</span>
      </div>
    </Link>
  )
}

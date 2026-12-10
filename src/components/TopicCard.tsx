import { Link } from 'react-router-dom'
import type { Topic } from '../data/types'

export default function TopicCard({ topic }: { topic: Topic }) {
  return (
    <Link
      to={`/topic/${topic.id}`}
      className="topic-card"
      style={{ background: topic.gradient }}
    >
      <div>
        <div className="topic-num">TOPIC {topic.number}</div>
        <div className="topic-emoji">{topic.emoji}</div>
        <h3>{topic.title}</h3>
        <div className="sub">{topic.subtitle}</div>
      </div>
      <div className="go">进入探索馆 <span>→</span></div>
    </Link>
  )
}

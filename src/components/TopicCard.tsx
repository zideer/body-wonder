import { Link } from 'react-router-dom'
import type { Topic } from '../data/types'
import { IMAGES_READY, imageByKey, imagePath, topicImageKey } from '../data/images'
import { articles } from '../data/articles'

export default function TopicCard({ topic }: { topic: Topic }) {
  const asset = imageByKey(topicImageKey[topic.id] ?? '')
  const withImage = IMAGES_READY && !!asset
  const count = articles.filter((a) => a.topicId === topic.id).length

  return (
    <Link
      to={`/topic/${topic.id}`}
      className={`topic-card${withImage ? ' media' : ''}`}
      style={{ background: topic.gradient }}
    >
      {withImage && asset && (
        <img className="tc-media" src={imagePath(asset)} alt={topic.title} loading="lazy" />
      )}
      <div>
        <div className="topic-num">TOPIC {topic.number}</div>
        <div className="topic-emoji">{topic.emoji}</div>
        <h3>{topic.title}</h3>
        <div className="sub">{topic.subtitle}</div>
      </div>
      <div className="go">{count} 篇 · 翻开 →</div>
    </Link>
  )
}

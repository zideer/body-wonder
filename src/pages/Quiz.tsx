import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Breadcrumb from '../components/Breadcrumb'
import QuizCard from '../components/QuizCard'
import { topics, getTopic } from '../data/topics'
import { quizzes, getQuizByTopic } from '../data/quizzes'
import { useProgress } from '../hooks/useProgress'
import NotFound from './NotFound'

export default function Quiz() {
  const { topicId } = useParams()
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null)

  if (topicId) {
    const topic = getTopic(topicId)
    if (!topic) return <NotFound />
    const questions = getQuizByTopic(topic.id)
    return (
      <>
        <div className="page-hero">
          <div className="container">
            <Breadcrumb items={[{ label: '知识闯关', to: '/quiz' }, { label: topic.title }]} />
            <span className="eyebrow">🏆 主题闯关</span>
            <h1>{topic.emoji} {topic.title} · 知识闯关</h1>
            <p>共 {questions.length} 道题，答对越多，星星越多！</p>
          </div>
        </div>
        <section className="section">
          <div className="container-narrow"><QuizCard questions={questions} levelId={`topic-${topic.id}`} title={`${topic.title}挑战`} /></div>
        </section>
      </>
    )
  }

  const activeQuestions = selectedTopic ? getQuizByTopic(selectedTopic) : quizzes.slice(0, 10)
  const activeTopic = selectedTopic ? getTopic(selectedTopic) : null
  const { progress } = useProgress()

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <Breadcrumb items={[{ label: '知识闯关' }]} />
          <span className="eyebrow">🏆 人体知识大闯关</span>
          <h1>回答问题，收集星星和徽章！</h1>
          <p>选择题、判断题、挑战赛……用闯关的方式巩固你学到的知识。你已经拥有 <strong style={{ color: 'var(--primary)' }}>{progress.stars} ⭐</strong>。</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <h2 className="section-title" style={{ fontSize: 28 }}>选择挑战模式</h2>
          <div className="tab-bar" style={{ marginTop: 20 }}>
            <button className={`tab-btn${selectedTopic === null ? ' active' : ''}`} onClick={() => setSelectedTopic(null)}>🌍 综合挑战赛</button>
            {topics.map((t) => (
              <button key={t.id} className={`tab-btn${selectedTopic === t.id ? ' active' : ''}`} onClick={() => setSelectedTopic(t.id)}>{t.emoji} {t.title}</button>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 28 }}>
            {topics.map((t) => {
              const done = progress.completedQuizzes.includes(`topic-${t.id}`)
              return (
                <Link key={t.id} to={`/quiz/${t.id}`} className="badge-chip" style={{ background: done ? '#E8F9EE' : undefined, color: done ? '#1B7A3D' : undefined }}>
                  {done ? '✅' : '🎯'} {t.title}
                </Link>
              )
            })}
          </div>

          <div className="container-narrow" style={{ padding: 0 }}>
            <QuizCard
              key={selectedTopic ?? 'general'}
              questions={activeQuestions}
              levelId={selectedTopic ? `topic-${selectedTopic}` : 'general'}
              title={activeTopic ? `${activeTopic.title}挑战` : '综合知识挑战赛'}
            />
          </div>
        </div>
      </section>
    </>
  )
}

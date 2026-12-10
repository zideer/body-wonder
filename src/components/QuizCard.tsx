import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { QuizQuestion } from '../data/types'
import { useProgress } from '../hooks/useProgress'

export default function QuizCard({ questions, levelId, title }: { questions: QuizQuestion[]; levelId: string; title?: string }) {
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<number | boolean | null>(null)
  const [score, setScore] = useState(0)
  const [done, setDone] = useState(false)
  const { completeQuiz } = useProgress()

  if (questions.length === 0) return <div className="card">这个主题的题目正在准备中，稍后再来吧！</div>

  const q = questions[index]
  const isCorrect = (value: number | boolean) => value === q.answer

  const choose = (value: number | boolean) => {
    if (selected !== null) return
    setSelected(value)
    if (isCorrect(value)) setScore((s) => s + 1)
  }

  const next = () => {
    if (index + 1 < questions.length) {
      setIndex(index + 1)
      setSelected(null)
    } else {
      const stars = score >= questions.length ? 3 : score >= questions.length / 2 ? 2 : 1
      completeQuiz(levelId, stars)
      setDone(true)
    }
  }

  const restart = () => {
    setIndex(0); setSelected(null); setScore(0); setDone(false)
  }

  if (done) {
    const stars = score >= questions.length ? 3 : score >= questions.length / 2 ? 2 : 1
    return (
      <div className="quiz-card text-center" style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 72, marginBottom: 8 }}>🎉</div>
        <h2 style={{ marginBottom: 12 }}>闯关完成！</h2>
        <div className="stars" style={{ justifyContent: 'center', marginBottom: 16 }}>
          {[0, 1, 2].map((i) => <span key={i} style={{ opacity: i < stars ? 1 : 0.25 }}>⭐</span>)}
        </div>
        <p style={{ color: 'var(--ink-2)', marginBottom: 8 }}>答对 {score} / {questions.length} 题，获得 <strong>{stars}</strong> 颗星星！</p>
        <p style={{ color: 'var(--muted)', fontSize: 14, marginBottom: 24 }}>星星和徽章已存入「我的探险徽章」。</p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn btn-primary" onClick={restart}>再挑战一次</button>
          <Link to="/quiz" className="btn btn-outline">返回闯关地图</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="quiz-card">
      {title && <h3 style={{ marginBottom: 16 }}>{title}</h3>}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <span style={{ fontWeight: 800, color: 'var(--primary)' }}>第 {index + 1} / {questions.length} 题</span>
        <span style={{ fontWeight: 800, color: 'var(--orange)' }}>⭐ {score}</span>
      </div>
      <div className="quiz-progress" style={{ marginBottom: 28 }}>
        <div className="quiz-progress-bar" style={{ width: `${((index + (selected !== null ? 1 : 0)) / questions.length) * 100}%` }} />
      </div>

      <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', marginBottom: 24 }}>
        <span style={{ fontSize: 44, lineHeight: 1 }}>{q.emoji}</span>
        <h2 style={{ fontSize: 24, lineHeight: 1.4 }}>{q.question}</h2>
      </div>

      {q.type === 'choice' ? (
        <div>
          {q.options?.map((opt, i) => {
            const value = i
            const chosen = selected === value
            let cls = 'quiz-option'
            if (selected !== null) {
              if (value === q.answer) cls += ' correct'
              else if (chosen) cls += ' wrong'
            }
            return (
              <button key={i} className={cls} onClick={() => choose(value)} disabled={selected !== null}>
                <span className="key">{String.fromCharCode(65 + i)}</span>
                {opt}
                {selected !== null && value === q.answer && <span style={{ marginLeft: 'auto' }}>✓</span>}
              </button>
            )
          })}
        </div>
      ) : (
        <div>
          {[true, false].map((value) => {
            let cls = 'quiz-option'
            if (selected !== null) {
              if (value === q.answer) cls += ' correct'
              else if (selected === value) cls += ' wrong'
            }
            return (
              <button key={String(value)} className={cls} onClick={() => choose(value)} disabled={selected !== null}>
                <span className="key">{value ? '✓' : '✕'}</span>
                {value ? '正确' : '错误'}
              </button>
            )
          })}
        </div>
      )}

      {selected !== null && (
        <div className="info-box" style={{ marginTop: 20 }}>
          <strong>{isCorrect(selected) ? '✅ 答对了！' : '💡 再想想'}</strong>
          <p style={{ marginTop: 6 }}>{q.explanation}</p>
          <button className="btn btn-primary btn-sm" style={{ marginTop: 16 }} onClick={next}>
            {index + 1 < questions.length ? '下一题 →' : '查看成绩 🎉'}
          </button>
        </div>
      )}
    </div>
  )
}

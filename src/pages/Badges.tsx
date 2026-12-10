import Breadcrumb from '../components/Breadcrumb'
import { Link } from 'react-router-dom'
import { useProgress } from '../hooks/useProgress'

const badgeDefs = [
  { id: 'first-step', icon: '🚀', name: '探险起步', desc: '阅读第一篇知识文章', test: (p: { readArticles: string[] }) => p.readArticles.length >= 1 },
  { id: 'bookworm', icon: '📚', name: '知识小书虫', desc: '阅读 10 篇文章', test: (p: { readArticles: string[] }) => p.readArticles.length >= 10 },
  { id: 'scholar', icon: '🎓', name: '人体大学者', desc: '阅读 30 篇文章', test: (p: { readArticles: string[] }) => p.readArticles.length >= 30 },
  { id: 'star-10', icon: '⭐', name: '收集 10 星', desc: '累计获得 10 颗星星', test: (p: { stars: number }) => p.stars >= 10 },
  { id: 'star-50', icon: '🌟', name: '闪耀 50 星', desc: '累计获得 50 颗星星', test: (p: { stars: number }) => p.stars >= 50 },
  { id: 'quiz-first', icon: '🧠', name: '闯关新手', desc: '完成第一个主题闯关', test: (p: { completedQuizzes: string[] }) => p.completedQuizzes.length >= 1 },
  { id: 'quiz-6', icon: '🏆', name: '闯关高手', desc: '完成 6 个主题闯关', test: (p: { completedQuizzes: string[] }) => p.completedQuizzes.length >= 6 },
  { id: 'experiment', icon: '🔬', name: '小小科学家', desc: '完成 3 个家庭实验', test: (p: { completedExperiments: string[] }) => p.completedExperiments.length >= 3 },
]

export default function Badges() {
  const { progress, reset } = useProgress()

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <Breadcrumb items={[{ label: '我的探险徽章' }]} />
          <div className="hero-kicker-row">
            <span className="hero-emoji">🏅</span>
            <span className="eyebrow">我的探险徽章 · ACHIEVEMENTS</span>
          </div>
          <h1>收集星星，解锁成就！</h1>
          <p>每阅读一篇文章、每答对一道题、每完成一个实验，都能获得星星。继续探索，解锁所有徽章吧！</p>
          <div style={{ display: 'flex', gap: 12, marginTop: 20, flexWrap: 'wrap' }}>
            <span className="badge-chip">⭐ {progress.stars} 颗星星</span>
            <span className="badge-chip">📖 已读 {progress.readArticles.length} 篇</span>
            <span className="badge-chip">🧠 闯关 {progress.completedQuizzes.length} 次</span>
            <span className="badge-chip">🔬 实验 {progress.completedExperiments.length} 个</span>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="sec-head">
            <div>
              <div className="kicker">BADGE WALL / {String(badgeDefs.length).padStart(2, '0')}</div>
              <h2>我的徽章墙</h2>
            </div>
            <div className="side">已解锁 {badgeDefs.filter((b) => b.test(progress)).length} / {badgeDefs.length}</div>
          </div>
          <div className="badge-grid" style={{ marginTop: 28 }}>
            {badgeDefs.map((b) => {
              const earned = b.test(progress)
              return (
                <div className={`badge-item${earned ? ' earned' : ''}`} key={b.id}>
                  <div className="icon">{b.icon}</div>
                  <h4>{b.name}</h4>
                  <p>{b.desc}</p>
                  <div style={{ marginTop: 8, fontSize: 11, fontWeight: 900, letterSpacing: '0.1em', color: earned ? '#1B7A3D' : 'var(--ink-stamp)' }}>
                    {earned ? '✅ 已解锁' : '🔒 未解锁'}
                  </div>
                </div>
              )
            })}
          </div>

          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/topics" className="btn btn-primary">继续探索更多知识 →</Link>
            <div style={{ marginTop: 24 }}>
              <button
                className="btn btn-outline btn-sm"
                onClick={() => { if (window.confirm('确定要清空所有星星和徽章吗？此操作无法撤销。')) reset() }}
              >
                重置我的进度
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

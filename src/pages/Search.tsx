import { useSearchParams } from 'react-router-dom'
import Breadcrumb from '../components/Breadcrumb'
import ArticleCard from '../components/ArticleCard'
import { articles } from '../data/articles'
import { topics } from '../data/topics'

export default function Search() {
  const [params] = useSearchParams()
  const q = (params.get('q') ?? '').trim().toLowerCase()

  const results = q
    ? articles.filter((a) =>
        a.title.toLowerCase().includes(q) ||
        a.lead.toLowerCase().includes(q) ||
        a.sections.some((s) => s.heading.toLowerCase().includes(q) || s.paragraphs.some((p) => p.toLowerCase().includes(q))) ||
        a.funFact.toLowerCase().includes(q) ||
        topics.find((t) => t.id === a.topicId)?.title.toLowerCase().includes(q)
      )
    : []

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <Breadcrumb items={[{ label: '搜索结果' }]} />
          <span className="eyebrow">🔍 搜索</span>
          <h1>搜索“{q}”</h1>
          <p>找到 {results.length} 篇相关知识文章。</p>
        </div>
      </div>
      <section className="section">
        <div className="container">
          {results.length > 0 ? (
            <div className="article-grid">
              {results.map((a) => <ArticleCard key={a.id} article={a} topic={topics.find((t) => t.id === a.topicId)} />)}
            </div>
          ) : (
            <div className="card" style={{ textAlign: 'center', padding: 60 }}>
              <div style={{ fontSize: 64, marginBottom: 16 }}>🔎</div>
              <h2>没有找到相关内容</h2>
              <p style={{ color: 'var(--muted)', marginTop: 8 }}>试试搜索“心脏”“大脑”“睡眠”“消化”等关键词。</p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}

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
          <div className="hero-kicker-row">
            <span className="hero-emoji">🔍</span>
            <span className="eyebrow">站内检索 · SEARCH</span>
          </div>
          <h1>搜索“{q}”</h1>
          <p>找到 {results.length} 篇相关知识文章。</p>
        </div>
      </div>
      <section className="section">
        <div className="container">
          <div className="sec-head">
            <div>
              <div className="kicker">SEARCH RESULTS / {String(results.length).padStart(2, '0')}</div>
              <h2>检索结果</h2>
            </div>
            <div className="side">关键词：{q || '暂无'}</div>
          </div>
          <div style={{ marginTop: 28 }}>
            {results.length > 0 ? (
              <div className="article-grid">
                {results.map((a) => <ArticleCard key={a.id} article={a} topic={topics.find((t) => t.id === a.topicId)} />)}
              </div>
            ) : (
              <div className="search-empty">
                <div className="glyph">🔎</div>
                <h2>没有找到相关内容</h2>
                <p>试试搜索“心脏”“大脑”“睡眠”“消化”等关键词。</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}

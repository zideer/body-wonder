import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import Breadcrumb from '../components/Breadcrumb'
import Figure from '../components/Figure'
import { getArticle, getArticlesByTopic } from '../data/articles'
import { getTopic, topics } from '../data/topics'
import { IMAGES_READY, imageByKey, topicImageKey } from '../data/images'
import { useProgress } from '../hooks/useProgress'
import NotFound from './NotFound'

export default function ArticleDetail() {
  const { id } = useParams()
  const article = getArticle(id ?? '')
  const { markArticle, progress } = useProgress()

  useEffect(() => {
    if (article) markArticle(article.id)
  }, [article?.id, markArticle])

  if (!article) return <NotFound />

  const topic = getTopic(article.topicId)
  const topicArts = getArticlesByTopic(article.topicId).sort((a, b) => a.chapterIndex - b.chapterIndex)
  const idx = topicArts.findIndex((a) => a.id === article.id)
  const nextArticle = topicArts[idx + 1]
  const isLastInTopic = idx === topicArts.length - 1
  const read = progress.readArticles.includes(article.id)
  const heroImg = imageByKey(topicImageKey[article.topicId] ?? '')

  return (
    <>
      <div className="page-hero">
        <div className="container-narrow">
          <Breadcrumb items={[
            { label: '主题馆', to: '/topics' },
            { label: topic?.title ?? '', to: `/topic/${topic?.id}` },
            { label: article.title },
          ]} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 12 }}>
            <span className="hero-emoji">{article.emoji}</span>
            <div>
              <span className="eyebrow">第 {article.chapterIndex} 章 · 约 {article.readMinutes} 分钟</span>
              <h1 style={{ fontSize: 'clamp(28px,4.5vw,42px)' }}>{article.title}</h1>
            </div>
          </div>
          <div className="article-byline">
            <span>文 / <b>BodyWonder 编辑部</b></span>
            <span>{topic?.title}</span>
            <span>适读 6–12 岁</span>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="article-layout">
            <article className="prose" style={{ maxWidth: 760 }}>
              <div className="article-lead" style={{ marginBottom: 32 }}>
                <strong>🪄 故事开始</strong>
                <p style={{ marginTop: 8 }}>{article.lead}</p>
              </div>

              {IMAGES_READY && heroImg && (
                <Figure asset={heroImg} className="article-hero-figure" showCaption />
              )}

              {article.sections.map((sec, i) => (
                <section key={i} id={`sec-${i}`}>
                  <h3>{sec.heading}</h3>
                  {sec.paragraphs.map((p, j) => <p key={j}>{p}</p>)}
                  {sec.list && (
                    <ul>{sec.list.map((item, k) => <li key={k}>{item}</li>)}</ul>
                  )}
                  {sec.highlight && <div className="fact-box" style={{ margin: '20px 0' }}>{sec.highlight}</div>}
                </section>
              ))}

              <div className="fact-box" style={{ marginTop: 36 }}>
                <div className="label">✨ 冷知识时间</div>
                <p style={{ fontSize: 17, fontWeight: 700 }}>{article.funFact}</p>
              </div>

              <div className="refs-box" style={{ marginTop: 36 }}>
                <h4 style={{ fontSize: 15, marginBottom: 10 }}>📚 参考资料</h4>
                <ul style={{ paddingLeft: 20 }}>
                  {article.references.map((r, i) => <li key={i} style={{ fontSize: 13, color: 'var(--ink-soft)' }}>{r}</li>)}
                </ul>
                <p style={{ fontSize: 12, color: 'var(--ink-soft)', marginTop: 10 }}>本文内容面向儿童科普，力求科学准确；如有健康疑问，请咨询专业医生。</p>
              </div>

              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 32 }}>
                {read && <span className="badge-chip">✅ 已阅读 · +1 ⭐</span>}
                {topic && <Link to={`/quiz/${topic.id}`} className="btn btn-primary btn-sm">🧠 去闯关</Link>}
                {topic && <Link to={`/topic/${topic.id}`} className="btn btn-outline btn-sm">返回主题馆</Link>}
              </div>

              {nextArticle && (
                <Link to={`/article/${nextArticle.id}`} className="next-teaser">
                  <div className="kicker">下一章 →</div>
                  <h3>{nextArticle.emoji} {nextArticle.title}</h3>
                </Link>
              )}

              {isLastInTopic && (
                <div style={{ marginTop: 40 }}>
                  <Link to={`/topic/${topic?.id}`} className="btn btn-primary">🎓 完成本主题，去闯关</Link>
                </div>
              )}
            </article>

            <aside className="article-sidebar">
              <div className="card" style={{ padding: 20 }}>
                <h4 className="side-head">📑 本章导航</h4>
                <div className="toc">
                  {article.sections.map((s, i) => <a key={i} href={`#sec-${i}`}>{s.heading}</a>)}
                </div>
              </div>
              <div className="card" style={{ padding: 20, marginTop: 16 }}>
                <h4 className="side-head">🗂️ 探索其他主题</h4>
                <div className="toc">
                  {topics.filter((t) => t.id !== article.topicId).slice(0, 6).map((t) => (
                    <Link key={t.id} to={`/topic/${t.id}`}>{t.emoji} {t.title}</Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}

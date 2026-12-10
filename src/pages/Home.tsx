import { Link } from 'react-router-dom'
import { topics } from '../data/topics'
import { articles } from '../data/articles'
import { dailyFact } from '../data/funFacts'
import { experiments } from '../data/experiments'
import { useProgress } from '../hooks/useProgress'
import type { Article } from '../data/types'

const byId = (id: string) => articles.find((a) => a.id === id)
const pickArticles = (ids: string[]) =>
  ids.map(byId).filter((a): a is Article => Boolean(a))
const topicOf = (topicId: string) => topics.find((t) => t.id === topicId)

const coverIds = ['a-heart-01', 'a-lung-01', 'a-immune-01']
const readingIds = ['a-life-09', 'a-sense-12', 'a-sleep-10']

const bodyTalk = [
  { who: '心脏', emoji: '❤️', quote: '我一天大约跳动十万次。你睡着的时候，我也在认真上班。' },
  { who: '大脑', emoji: '🧠', quote: '你看到的、想到的、记住的，都有我的参与。我这里住着约 860 亿个神经元。' },
  { who: '胃', emoji: '🫃', quote: '食物交给我，我会用肌肉把它们搅拌成食糜，再一点点送进小肠。' },
  { who: '皮肤', emoji: '🛡️', quote: '我是身体最大的器官，像一件会自己修复的盔甲，替你挡住外面的世界。' },
]

const systems = [
  { id: 'heart-blood', glyph: '❤️', desc: '心脏泵血，血管把氧气和营养送到每个细胞。' },
  { id: 'respiratory', glyph: '🫁', desc: '从鼻腔到肺泡，一次次呼吸完成气体交换。' },
  { id: 'digestive', glyph: '🍎', desc: '把食物拆成小分子，变成身体能用的能量。' },
  { id: 'brain-nervous', glyph: '🧠', desc: '思考、记忆、指挥动作，是全身的司令部。' },
  { id: 'skeletal-muscle', glyph: '🦴', desc: '骨骼支撑身体，肌肉让每一次动作成为可能。' },
  { id: 'immune', glyph: '🛡️', desc: '一道看不见的防线，日夜抵御病原体。' },
]

const numbers = [
  { value: '37 万亿', label: 'Cells', desc: '构成一个身体的细胞数量。' },
  { value: '206', label: 'Bones', desc: '成年人骨骼的总数。' },
  { value: '860 亿', label: 'Neurons', desc: '大脑里神经元的近似数量。' },
  { value: '10 万', label: 'Beats / day', desc: '心脏一天大约跳动的次数。' },
]

export default function Home() {
  const fact = dailyFact()
  const { progress } = useProgress()

  const featured = byId('a-brain-01') ?? articles[0]
  const featuredTopic = topicOf(featured.topicId)
  const featuredCount = articles.filter((a) => a.topicId === featured.topicId).length
  const coverLines = pickArticles(coverIds)
  const recommended = pickArticles(readingIds)
  const topExperiments = experiments.slice(0, 3)

  return (
    <div className="issue">
      <div className="issue-inner">
        <header className="issue-masthead">
          <div className="row">
            <div className="brand-lockup">
              <b>BodyWonder</b>
              <span>人体探索志</span>
            </div>
            <div>第 02 期 · 2026 春季刊</div>
            <div>12 大主题馆 · {articles.length} 篇文章</div>
          </div>
        </header>

        <section className="issue-cover">
          <Link
            to={`/article/${featured.id}`}
            className="cover-story"
            style={{ background: featuredTopic?.gradient }}
          >
            <span className="cover-watermark" aria-hidden>{featured.emoji}</span>
            <div className="cover-body">
              <span className="cover-kicker">本期封面故事 · {featuredTopic?.title}</span>
              <h1 className="cover-title">{featured.title}</h1>
              <p className="cover-standfirst">{featured.lead}</p>
              <div className="cover-meta">
                <span>阅读 {featured.readMinutes} 分钟</span>
                <span>{featuredCount} 篇章节</span>
                <span>适读 6–12 岁</span>
              </div>
            </div>
          </Link>

          <aside className="cover-lines">
            <div className="cl-head">本期要目 / In this issue</div>
            {coverLines.map((a, i) => (
              <Link className="cover-line" key={a.id} to={`/article/${a.id}`}>
                <span className="no">{String(i + 2).padStart(2, '0')}</span>
                <h3>{a.title}</h3>
                <p>{topicOf(a.topicId)?.title} · {a.readMinutes} 分钟</p>
              </Link>
            ))}
          </aside>
        </section>

        <section className="issue-note">
          <div className="note-label">
            编者的话
            <strong>从身体出发，<br />认识整个世界</strong>
          </div>
          <p className="note-text">
            一个孩子最早的好奇，往往从自己开始：心跳为什么会在紧张时加快？吃下去的食物去了哪里？
            这一期，我们把人体拆成十二个可以走进去的房间，用故事、数字和可以动手的小实验，
            陪你把“我”这本书，一页一页读下去。
          </p>
          <div className="note-stats">
            <div><span>知识文章</span><b>{articles.length} 篇</b></div>
            <div><span>互动问答</span><b>108 道</b></div>
            <div><span>人体冷知识</span><b>102 条</b></div>
            <div><span>家庭实验</span><b>{experiments.length} 个</b></div>
          </div>
        </section>

        <section className="issue-section">
          <div className="sec-head">
            <div>
              <div className="kicker">02 / Contents</div>
              <h2>本期目录</h2>
            </div>
            <div className="side">十二个主题馆 · 按序号探索</div>
          </div>
          <div className="toc-grid">
            {topics.map((t) => {
              const count = articles.filter((a) => a.topicId === t.id).length
              return (
                <Link className="toc-row" key={t.id} to={`/topic/${t.id}`}>
                  <span className="no">{t.number}</span>
                  <span className="t">{t.emoji} {t.title}<em>{t.subtitle}</em></span>
                  <span className="leader" aria-hidden />
                  <span className="pages">{count} 篇</span>
                </Link>
              )
            })}
          </div>
        </section>

        <section className="issue-section" style={{ paddingTop: 0 }}>
          <div className="sec-head">
            <div>
              <div className="kicker">03 / Feature</div>
              <h2>身体里的六套系统</h2>
            </div>
            <Link to="/body-map" className="side" style={{ color: 'var(--primary)' }}>
              打开人体地图 →
            </Link>
          </div>
          <div className="spread-grid">
            {systems.map((s, i) => {
              const topic = topicOf(s.id)
              if (!topic) return null
              return (
                <Link className="spread-cell" key={s.id} to={`/topic/${topic.id}`}>
                  <div className="idx">FIG. {String(i + 1).padStart(2, '0')}</div>
                  <span className="glyph" aria-hidden>{s.glyph}</span>
                  <h3>{topic.title}</h3>
                  <p>{s.desc}</p>
                  <span className="go">进入探索 →</span>
                </Link>
              )
            })}
          </div>
        </section>

        <section className="issue-section">
          <div className="sec-head">
            <div>
              <div className="kicker">04 / Column</div>
              <h2>假如身体会说话</h2>
            </div>
            <div className="side">特别专栏 · 四位住客的来信</div>
          </div>
          <div className="qa-grid">
            {bodyTalk.map((b) => (
              <article className="qa" key={b.who}>
                <span className="mark" aria-hidden>“</span>
                <p className="quote">{b.quote}</p>
                <div className="who"><b>{b.emoji} {b.who}</b> · 身体住客</div>
              </article>
            ))}
          </div>
        </section>

        <section className="issue-section" style={{ paddingTop: 0 }}>
          <div className="numbers">
            {numbers.map((n) => (
              <div className="num-cell" key={n.label}>
                <b>{n.value}</b>
                <span>{n.label}</span>
                <p>{n.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="issue-section">
          <div className="sec-head">
            <div>
              <div className="kicker">06 / Workshop</div>
              <h2>家庭实验手册</h2>
            </div>
            <Link to="/experiments" className="side" style={{ color: 'var(--primary)' }}>
              全部 {experiments.length} 个实验 →
            </Link>
          </div>
          <div className="lab-grid">
            {topExperiments.map((e, i) => (
              <Link className="lab-card" key={e.id} to="/experiments">
                <div className="no">实验 {String(i + 1).padStart(2, '0')}</div>
                <span className="glyph" aria-hidden>{e.emoji}</span>
                <h3>{e.title}</h3>
                <div className="meta">{e.duration} · {e.ageRange}</div>
              </Link>
            ))}
          </div>
        </section>

        <section className="issue-section">
          <div className="sec-head">
            <div>
              <div className="kicker">07 / Test</div>
              <h2>冷知识与闯关</h2>
            </div>
            <div className="side">读完这一期，来测一测</div>
          </div>
          <div className="duo">
            <div className="duo-panel fact">
              <div className="kicker">今日冷知识</div>
              <span className="glyph-bg" aria-hidden>{fact.emoji}</span>
              <h3>{fact.question}</h3>
              <p>{fact.answer}</p>
              <Link to="/fun-facts" className="btn btn-outline duo-cta">翻阅全部冷知识</Link>
            </div>
            <div className="duo-panel">
              <div className="kicker">知识闯关</div>
              <span className="glyph-bg" aria-hidden>🧠</span>
              <h3>你已经收集了 {progress.stars} 颗星</h3>
              <p>108 道趣味问答，答对就能点亮星星、收集徽章。从你最感兴趣的主题开始吧。</p>
              <Link to="/quiz" className="btn btn-primary duo-cta">开始闯关 →</Link>
            </div>
          </div>
        </section>

        <section className="issue-section">
          <div className="sec-head">
            <div>
              <div className="kicker">08 / Reading</div>
              <h2>继续阅读</h2>
            </div>
            <Link to="/topics" className="side" style={{ color: 'var(--primary)' }}>
              全部章节 →
            </Link>
          </div>
          <div className="read-grid">
            {recommended.map((a) => (
              <Link className="read-item" key={a.id} to={`/article/${a.id}`}>
                <div className="kicker">{topicOf(a.topicId)?.title} · {a.readMinutes} 分钟</div>
                <h3>{a.title}</h3>
                <p>{a.lead}</p>
              </Link>
            ))}
          </div>
        </section>

        <footer className="issue-end">
          <div>
            <div className="next">下一期 · 仍在身体里</div>
            <h2>每一次好奇，都是一次探险。</h2>
          </div>
          <div className="actions">
            <Link to="/topics" className="btn btn-primary">进入主题馆</Link>
            <Link to="/body-map" className="btn btn-outline">打开人体地图</Link>
          </div>
        </footer>
      </div>
    </div>
  )
}

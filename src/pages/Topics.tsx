import TopicCard from '../components/TopicCard'
import Breadcrumb from '../components/Breadcrumb'
import { topics } from '../data/topics'
import { articles } from '../data/articles'

export default function Topics() {
  return (
    <>
      <div className="page-hero">
        <div className="container">
          <Breadcrumb items={[{ label: '主题馆' }]} />
          <div className="hero-kicker-row">
            <span className="hero-emoji">🔭</span>
            <span className="eyebrow">12 大探索主题馆 · TOPIC INDEX</span>
          </div>
          <h1>选一个主题，开始你的身体探险</h1>
          <p>每个主题馆包含 12–13 个精心编写的章节，共 {articles.length} 个知识探索章节，还有互动内容与趣味问答。</p>
        </div>
      </div>
      <section className="section">
        <div className="container">
          <div className="sec-head" style={{ marginBottom: 28 }}>
            <div>
              <div className="kicker">TOPIC INDEX / 12</div>
              <h2>十二个主题馆</h2>
            </div>
            <div className="side">从生命的诞生，到身体里的超级器官</div>
          </div>
          <div className="topic-grid">
            {topics.map((t) => <TopicCard key={t.id} topic={t} />)}
          </div>
        </div>
      </section>
    </>
  )
}

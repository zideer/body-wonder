import { Link } from 'react-router-dom'

const columns = [
  {
    title: '探索',
    links: [
      { to: '/topics', label: '12 大主题馆' },
      { to: '/body-map', label: '人体探索地图' },
      { to: '/microscopic', label: '显微镜下的世界' },
      { to: '/journey', label: '食物旅行记' },
    ],
  },
  {
    title: '互动',
    links: [
      { to: '/quiz', label: '人体知识闯关' },
      { to: '/experiments', label: '家庭科学实验室' },
      { to: '/fun-facts', label: '人体冷知识' },
      { to: '/badges', label: '我的探险徽章' },
    ],
  },
  {
    title: '更多',
    links: [
      { to: '/rankings', label: '器官排行榜' },
      { to: '/numbers', label: '人体数字博物馆' },
      { to: '/scientists', label: '科学家的故事' },
      { to: '/health', label: '健康生活指南' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-mast">
          <div className="fm-title">BodyWonder <span>人体探索志</span></div>
          <div className="fm-meta">2026 春季刊 · 12 大主题馆 · 150 篇文章</div>
        </div>
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="logo-text">🔬 奇妙人体探险家<small>BODY WONDER</small></div>
            <p>探索身体里的奇妙世界！用科学、有趣、适龄的方式，带孩子认识自己的身体。</p>
          </div>
          {columns.map((col) => (
            <div className="footer-col" key={col.title}>
              <h4>{col.title}</h4>
              {col.links.map((link) => (
                <Link key={link.to} to={link.to}>{link.label}</Link>
              ))}
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          © 2026 BodyWonder · 奇妙人体探险家　|　科学准确 · 适龄教育 · 快乐探索
        </div>
      </div>
    </footer>
  )
}

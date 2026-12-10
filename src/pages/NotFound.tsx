import { Link } from 'react-router-dom'
import Breadcrumb from '../components/Breadcrumb'

export default function NotFound() {
  return (
    <div className="page-hero" style={{ minHeight: '48vh' }}>
      <div className="container">
        <Breadcrumb items={[{ label: '页面未找到' }]} />
        <div className="hero-kicker-row">
          <span className="hero-emoji">🧭</span>
          <span className="eyebrow">迷路了 · LOST PAGE</span>
        </div>
        <h1>这张地图上，没有这一页</h1>
        <p>这个页面好像不在我们的探险地图上。可能是链接写错了，或者这一页搬去了别的地方。</p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 24 }}>
          <Link to="/" className="btn btn-primary">返回首页 🏠</Link>
          <Link to="/topics" className="btn btn-outline">去主题馆逛逛</Link>
        </div>
      </div>
    </div>
  )
}

import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="section" style={{ minHeight: '60vh', display: 'grid', placeItems: 'center' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 100, marginBottom: 16 }}>🧭</div>
        <h1 style={{ fontSize: 40, marginBottom: 12 }}>迷路了？</h1>
        <p style={{ color: 'var(--muted)', marginBottom: 28 }}>这个页面好像不在我们的探险地图上。</p>
        <Link to="/" className="btn btn-primary">返回首页 🏠</Link>
      </div>
    </section>
  )
}

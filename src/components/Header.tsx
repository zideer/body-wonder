import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'

const navItems = [
  { to: '/topics', label: '主题馆' },
  { to: '/body-map', label: '人体地图' },
  { to: '/quiz', label: '知识闯关' },
  { to: '/experiments', label: '实验室' },
  { to: '/fun-facts', label: '冷知识' },
  { to: '/microscopic', label: '微观世界' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`)
      setOpen(false)
    }
  }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="logo" aria-label="BodyWonder 首页">
          <span className="logo-icon">🔬</span>
          <span className="logo-text">奇妙人体探险家<small>BODY WONDER</small></span>
        </Link>

        <span className="header-issue">第 02 期</span>

        <nav className={`main-nav${open ? ' open' : ''}`}>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <form className="header-search" onSubmit={onSearch}>
          <span>🔍</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索人体知识…"
            aria-label="搜索人体知识"
          />
        </form>

        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="打开菜单">
          {open ? '✕' : '☰'}
        </button>
      </div>
    </header>
  )
}

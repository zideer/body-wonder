import { useState } from 'react'
import Breadcrumb from '../components/Breadcrumb'
import { funFacts } from '../data/funFacts'

export default function FunFacts() {
  const [open, setOpen] = useState<string | null>(funFacts[0].id)
  const [filter, setFilter] = useState('全部')

  const categories = ['全部', ...Array.from(new Set(funFacts.map((f) => f.category)))]
  const shown = filter === '全部' ? funFacts : funFacts.filter((f) => f.category === filter)

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <Breadcrumb items={[{ label: '人体冷知识' }]} />
          <span className="eyebrow">🌟 人体冷知识</span>
          <h1>每天一个奇妙的人体事实</h1>
          <p>身体里藏着太多令人惊讶的小秘密！点开卡片，看看你能发现多少。</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="tab-bar">
            {categories.map((c) => <button key={c} className={`tab-btn${filter === c ? ' active' : ''}`} onClick={() => setFilter(c)}>{c}</button>)}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 20 }}>
            {shown.map((f) => {
              const isOpen = open === f.id
              return (
                <button
                  key={f.id}
                  className="card"
                  onClick={() => setOpen(isOpen ? null : f.id)}
                  style={{ textAlign: 'left', border: isOpen ? '2px solid var(--orange)' : '1px solid var(--line)' }}
                >
                  <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                    <span style={{ fontSize: 40 }}>{f.emoji}</span>
                    <div style={{ flex: 1 }}>
                      <h3 style={{ fontSize: 18, marginBottom: 4 }}>{f.question}</h3>
                      <div style={{ fontSize: 12, color: 'var(--muted)', marginBottom: isOpen ? 12 : 0 }}>{f.category}</div>
                      {isOpen && <p style={{ color: 'var(--ink-2)', lineHeight: 1.8 }}>{f.answer}</p>}
                    </div>
                    <span style={{ color: 'var(--orange)', fontSize: 20 }}>{isOpen ? '−' : '+'}</span>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}

import { useState } from 'react'
import Breadcrumb from '../components/Breadcrumb'
import { experiments } from '../data/experiments'
import { useProgress } from '../hooks/useProgress'

export default function Experiments() {
  const [active, setActive] = useState(experiments[0].id)
  const exp = experiments.find((e) => e.id === active) ?? experiments[0]
  const { progress, completeExperiment } = useProgress()
  const done = progress.completedExperiments.includes(exp.id)

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <Breadcrumb items={[{ label: '家庭科学实验室' }]} />
          <div className="hero-kicker-row">
            <span className="hero-emoji">🔬</span>
            <span className="eyebrow">家庭科学实验室 · LAB MANUAL</span>
          </div>
          <h1>在家也能做的人体科学实验</h1>
          <p>简单、安全、有趣！用家里的常见材料，亲手揭开身体的科学秘密。（请在成人监护下进行）</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="sec-head">
            <div>
              <div className="kicker">LAB MANUAL / {String(experiments.length).padStart(2, '0')}</div>
              <h2>挑一个实验开始</h2>
            </div>
            <div className="side">请在成人监护下进行</div>
          </div>
          <div className="map-layout" style={{ marginTop: 28 }}>
            <div>
              <div className="lab-list">
                {experiments.map((e, i) => (
                  <button
                    key={e.id}
                    className={`lab-pick${active === e.id ? ' active' : ''}`}
                    onClick={() => setActive(e.id)}
                  >
                    <div className="no">实验 {String(i + 1).padStart(2, '0')}</div>
                    <div style={{ fontSize: 30, margin: '10px 0 8px' }}>{e.emoji}</div>
                    <h3 style={{ fontSize: 15, margin: '0 0 6px' }}>{e.title}</h3>
                    <div style={{ fontSize: 11, color: 'var(--ink-soft)' }}>⏱ {e.duration} · {e.ageRange}</div>
                    {progress.completedExperiments.includes(e.id) && <div style={{ fontSize: 11, color: '#1B7A3D', marginTop: 6, fontWeight: 800 }}>✅ 已完成</div>}
                  </button>
                ))}
              </div>
            </div>

            <div className="card lab-detail" key={exp.id} style={{ animation: 'fadeUp 0.4s ease' }}>
              <div style={{ fontSize: 64, textAlign: 'center' }}>{exp.emoji}</div>
              <h2 style={{ fontSize: 26, textAlign: 'center', margin: '8px 0 16px' }}>{exp.title}</h2>
              <p style={{ color: 'var(--ink-2)', marginBottom: 20 }}>{exp.description}</p>

              <h4 style={{ fontSize: 16, marginBottom: 8 }}>🧰 准备材料</h4>
              <ul style={{ paddingLeft: 20, marginBottom: 20 }}>{exp.materials.map((m, i) => <li key={i} style={{ color: 'var(--ink-2)' }}>{m}</li>)}</ul>

              <h4 style={{ fontSize: 16, marginBottom: 8 }}>📝 实验步骤</h4>
              <ol style={{ paddingLeft: 20, marginBottom: 20 }}>{exp.steps.map((s, i) => <li key={i} style={{ color: 'var(--ink-2)', marginBottom: 6 }}>{s}</li>)}</ol>

              <div className="info-box" style={{ marginBottom: 16 }}>
                <strong>🔬 科学原理</strong>
                <p style={{ marginTop: 6 }}>{exp.science}</p>
              </div>
              <div className="fact-box">
                <div className="label">⚠️ 安全提示</div>
                <p>{exp.safety}</p>
              </div>
              <button
                className="btn btn-primary"
                style={{ marginTop: 20, width: '100%' }}
                disabled={done}
                onClick={() => completeExperiment(exp.id)}
              >
                {done ? '✅ 已完成，获得 +2 ⭐' : '🎉 我完成实验了（+2 ⭐）'}
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

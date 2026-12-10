import { Link } from 'react-router-dom'

const stats = [
  { value: '37 万亿', label: '个细胞', emoji: '🔬' },
  { value: '206', label: '块骨头', emoji: '🦴' },
  { value: '1颗', label: '不停工作的心脏', emoji: '❤️' },
]

function HeroArt() {
  return (
    <svg viewBox="0 0 520 480" className="hero-art" role="img" aria-label="卡通小科学家探索人体内部世界">
      <defs>
        <linearGradient id="hg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#0A84FF" /><stop offset="100%" stopColor="#5AC8FA" /></linearGradient>
        <linearGradient id="coat" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#fff" /><stop offset="100%" stopColor="#E3F0FF" /></linearGradient>
        <filter id="hs"><feDropShadow dx="0" dy="8" stdDeviation="10" floodOpacity="0.12" /></filter>
      </defs>

      {/* 背景光环 */}
      <circle cx="260" cy="240" r="190" fill="#E8F4FF" />
      <circle cx="260" cy="240" r="150" fill="none" stroke="#BBD9F5" strokeWidth="2" strokeDasharray="8 12" className="spin-slow" style={{ transformOrigin: '260px 240px' }} />

      {/* 漂浮装饰 */}
      <g className="float"><circle cx="70" cy="120" r="26" fill="#FFD60A" opacity="0.9" /><text x="70" y="128" textAnchor="middle" fontSize="24">⚛️</text></g>
      <g className="float" style={{ animationDelay: '1s' }}><circle cx="450" cy="100" r="22" fill="#30D158" opacity="0.85" /><text x="450" y="108" textAnchor="middle" fontSize="20">🧬</text></g>
      <g className="float" style={{ animationDelay: '2s' }}><circle cx="440" cy="360" r="28" fill="#FF9F0A" opacity="0.85" /><text x="440" y="368" textAnchor="middle" fontSize="22">🔬</text></g>
      <g className="float" style={{ animationDelay: '0.5s' }}><circle cx="80" cy="350" r="20" fill="#BF5AF2" opacity="0.8" /><text x="80" y="358" textAnchor="middle" fontSize="18">💡</text></g>

      {/* 人体轮廓卡 */}
      <g filter="url(#hs)">
        <rect x="168" y="70" width="184" height="340" rx="92" fill="#fff" />
        <rect x="168" y="70" width="184" height="340" rx="92" fill="none" stroke="#D6E8FB" strokeWidth="3" />
        <ellipse cx="260" cy="128" rx="34" ry="40" fill="#FFE0BD" />
        <path d="M226 118 Q260 88 294 118 L294 108 Q260 76 226 108 Z" fill="#4A3B32" />
        <circle cx="248" cy="128" r="3" fill="#3A2E28" /><circle cx="272" cy="128" r="3" fill="#3A2E28" />
        <path d="M250 144 Q260 152 270 144" fill="none" stroke="#C97B6A" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M214 178 Q260 164 306 178 L314 268 Q318 330 300 380 Q260 394 220 380 Q202 330 206 268 Z" fill="url(#hg)" opacity="0.14" />
        <path d="M214 178 Q260 164 306 178" fill="none" stroke="#0A84FF" strokeWidth="2" opacity="0.4" />
      </g>

      {/* 器官 */}
      <g className="pulse" style={{ transformOrigin: '262px 226px' }}>
        <path d="M252 218 C244 206 226 212 228 228 C230 244 252 252 262 262 C272 252 294 244 296 228 C298 212 280 206 272 218 C268 224 256 224 252 218 Z" fill="#FF5C5C" />
      </g>
      <g fill="#38BDF8" opacity="0.9"><path d="M228 182 Q240 172 250 184 Q244 204 232 206 Q222 198 228 182 Z" /><path d="M292 182 Q280 172 270 184 Q276 204 288 206 Q298 198 292 182 Z" /></g>
      <ellipse cx="260" cy="156" rx="20" ry="15" fill="#A78BFA" opacity="0.92" />
      <path d="M240 306 Q260 296 280 306 L284 336 Q260 346 236 336 Z" fill="#F59E0B" opacity="0.9" />
      <path d="M242 344 Q260 338 278 344 Q282 366 260 370 Q238 366 242 344 Z" fill="#30D158" opacity="0.85" />

      {/* 小科学家 */}
      <g transform="translate(28, 230)" filter="url(#hs)">
        <path d="M18 140 Q10 90 46 80 Q82 90 74 140 Z" fill="url(#coat)" stroke="#C9DFF5" strokeWidth="2" />
        <circle cx="46" cy="62" r="30" fill="#FFE0BD" />
        <path d="M16 58 Q46 22 76 58 L76 46 Q46 14 16 46 Z" fill="#FF9F0A" />
        <circle cx="36" cy="62" r="3" fill="#3A2E28" /><circle cx="56" cy="62" r="3" fill="#3A2E28" />
        <path d="M38 74 Q46 80 54 74" fill="none" stroke="#C97B6A" strokeWidth="2" strokeLinecap="round" />
        <rect x="30" y="44" width="32" height="20" rx="6" fill="none" stroke="#5AC8FA" strokeWidth="3" />
        <path d="M74 104 Q104 92 116 70" fill="none" stroke="#FFE0BD" strokeWidth="12" strokeLinecap="round" />
        <circle cx="120" cy="64" r="9" fill="#5AC8FA" stroke="#fff" strokeWidth="2" />
        <path d="M120 55 L120 44 M120 44 L132 40" stroke="#FFD60A" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* 放大镜 */}
      <g transform="translate(336, 268)" className="float" style={{ animationDelay: '1.5s' }}>
        <circle cx="40" cy="40" r="36" fill="#BEE3FF" opacity="0.55" stroke="#0A84FF" strokeWidth="6" />
        <path d="M66 66 L96 96" stroke="#0A84FF" strokeWidth="12" strokeLinecap="round" />
        <text x="40" y="48" textAnchor="middle" fontSize="26">🫁</text>
      </g>
    </svg>
  )
}

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="container hero-grid">
        <div className="hero-copy fade-up">
          <span className="eyebrow">🌟 儿童人体科学探索平台</span>
          <h1>你的身体，<br /><span className="text-gradient">藏着一个神奇的宇宙！</span></h1>
          <p>从大脑到心脏，从第一声啼哭到长大成人，一起揭开人体的秘密。</p>
          <div className="hero-actions">
            <Link to="/topics" className="btn btn-primary">🚀 开始人体探险</Link>
            <Link to="/body-map" className="btn btn-outline">🗺️ 打开人体地图</Link>
          </div>
          <div className="hero-stats">
            {stats.map((s) => (
              <div className="stat" key={s.label}>
                <span className="stat-emoji">{s.emoji}</span>
                <strong>{s.value}</strong>
                <small>{s.label}</small>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-visual fade-up"><HeroArt /></div>
      </div>
    </section>
  )
}

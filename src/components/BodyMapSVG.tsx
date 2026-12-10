import { useState } from 'react'
import { organs } from '../data/organs'

interface Props {
  activeId?: string | null
  onSelect?: (id: string) => void
  compact?: boolean
}

export default function BodyMapSVG({ activeId, onSelect, compact = false }: Props) {
  const [hover, setHover] = useState<string | null>(null)

  return (
    <svg
      className="body-map-svg"
      viewBox="0 0 400 700"
      role="img"
      aria-label="可点击的人体探索地图"
      style={{ maxWidth: compact ? 280 : 420 }}
    >
      <defs>
        <linearGradient id="bodyGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#DCEEFF" />
          <stop offset="100%" stopColor="#BBD9F5" />
        </linearGradient>
        <filter id="glow"><feGaussianBlur stdDeviation="3" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
      </defs>

      {/* 身体轮廓 */}
      <g fill="url(#bodyGrad)" stroke="#8FBEE8" strokeWidth="2">
        <ellipse cx="200" cy="68" rx="34" ry="42" />
        <rect x="188" y="106" width="24" height="20" rx="8" />
        <path d="M168 124 Q200 116 232 124 L246 190 Q252 240 244 300 L236 340 Q200 352 164 340 L156 300 Q148 240 154 190 Z" />
        <path d="M156 130 Q120 138 108 180 L82 290 Q78 305 90 308 Q102 310 106 296 L134 200 L152 190 Z" />
        <path d="M244 130 Q280 138 292 180 L318 290 Q322 305 310 308 Q298 310 294 296 L266 200 L248 190 Z" />
        <path d="M164 336 Q200 346 236 336 L244 470 Q240 490 228 492 L214 492 L208 400 L200 400 L194 492 L180 492 Q168 490 164 470 Z" />
        <path d="M178 490 Q196 484 212 490 L214 660 Q214 676 202 678 L196 678 Q184 678 184 662 Z" />
        <path d="M194 490 Q208 484 222 490 L222 660 Q222 676 210 678 L204 678 Q192 678 192 662 Z" />
      </g>

      {/* 面部 */}
      <circle cx="188" cy="66" r="3" fill="#5B8DB8" />
      <circle cx="212" cy="66" r="3" fill="#5B8DB8" />
      <path d="M190 84 Q200 90 210 84" fill="none" stroke="#5B8DB8" strokeWidth="2" strokeLinecap="round" />

      {/* 器官热点 */}
      {organs.map((organ) => {
        const isActive = activeId === organ.id || hover === organ.id
        return (
          <g
            key={organ.id}
            className={`organ-dot${isActive ? ' active' : ''}`}
            onMouseEnter={() => setHover(organ.id)}
            onMouseLeave={() => setHover(null)}
            onClick={() => onSelect?.(organ.id)}
            style={{ cursor: onSelect ? 'pointer' : 'default' }}
          >
            {isActive && <circle cx={organ.x} cy={organ.y} r={organ.size + 10} fill={organ.color} opacity={0.25} filter="url(#glow)" />}
            <circle
              cx={organ.x}
              cy={organ.y}
              r={organ.size}
              fill={organ.color}
              stroke="#fff"
              strokeWidth={isActive ? 3 : 1.5}
              opacity={0.92}
            />
            <circle cx={organ.x - organ.size * 0.3} cy={organ.y - organ.size * 0.3} r={organ.size * 0.25} fill="#fff" opacity={0.45} />
            <text
              x={organ.x}
              y={organ.y + 5}
              textAnchor="middle"
              fontSize={Math.max(11, organ.size * 0.75)}
              fill="#fff"
              fontWeight="800"
              style={{ pointerEvents: 'none', userSelect: 'none' }}
            >
              {organ.name.length > 3 ? organ.name.slice(0, 2) : organ.name}
            </text>
            {isActive && (
              <g>
                <rect x={organ.x - 42} y={organ.y - organ.size - 30} width={84} height={24} rx={12} fill="#1C1C1E" opacity={0.85} />
                <text x={organ.x} y={organ.y - organ.size - 14} textAnchor="middle" fontSize={12} fill="#fff" fontWeight="700">{organ.name}</text>
              </g>
            )}
          </g>
        )
      })}
    </svg>
  )
}

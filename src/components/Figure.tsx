import { useState } from 'react'
import { IMAGES_READY, imagePath, type ImageAsset } from '../data/images'

interface Props {
  asset: ImageAsset
  className?: string
  showCaption?: boolean
  eager?: boolean
}

/**
 * 统一的科学插画组件：懒加载、响应式、加载失败兜底。
 * 在 IMAGES_READY=false 时显示“插画生成中”占位（不是器官示意图），
 * 图片生成完成后无需改页面，所有位置自动切换为真实插画。
 */
export default function Figure({ asset, className = '', showCaption = true, eager = false }: Props) {
  const [failed, setFailed] = useState(false)

  return (
    <figure className={`figure ${className}`} data-ratio={asset.aspect}>
      {IMAGES_READY && !failed ? (
        <img
          src={imagePath(asset)}
          alt={asset.caption}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="figure-placeholder" role="img" aria-label={`插画待生成：${asset.caption}`}>
          <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true">
            <rect x="7" y="11" width="34" height="26" rx="5" fill="none" stroke="currentColor" strokeWidth="2.4" />
            <circle cx="17" cy="20" r="3.2" fill="currentColor" />
            <path d="M9 33 L19 23 L27 31 L33 25 L39 33" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>插画生成中</span>
        </div>
      )}
      {showCaption && <figcaption>{asset.caption}</figcaption>}
    </figure>
  )
}

import { siteConfig } from '../../config/site'

/**
 * @name 站点页脚
 * @description 为所有路由提供统一的站点落款与视觉场景索引。
 */
export default function SiteFooter() {
  const { brand } = siteConfig

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <p className="site-footer__brand">{brand.name}</p>
        <p className="site-footer__index">GALLERY / PAPER · 2026</p>
      </div>
    </footer>
  )
}

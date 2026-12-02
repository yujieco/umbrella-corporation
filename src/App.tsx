import { ArrowUpRight, LockKeyhole, Menu, X } from 'lucide-react'
import { lazy, Suspense, useEffect, useState } from 'react'
import { AboutCompany } from './AboutCompany'
import { Disclosures, LatestDisclosures } from './Disclosures'
import { carePath, localize, PublicPage } from './PublicPages'
import type { Language, Translation } from './PublicPages'

const StaffPortal = lazy(() => import('./StaffPortal').then(({ StaffPortal }) => ({ default: StaffPortal })))

const navigation = [
  { href: '/business', label: ['Business', '业务'] },
  { href: '/research', label: ['Research', '研发'] },
  { href: '/quality', label: ['Quality & Safety', '质量与安全'] },
  { href: '/disclosures', label: ['Disclosures', '公告与披露'] },
] as const

const routeTitles: Record<string, Translation> = {
  '/': ['Critical medicines. Continuous supply.', '关键药品，持续供应。'],
  '/business': ['Business', '业务'],
  '/research': ['Research', '研发'],
  '/quality': ['Quality & Safety', '质量与安全'],
  '/quality/report': ['Report a product concern', '报告产品问题'],
  '/quality/contact': ['Healthcare institution enquiries', '医疗机构联系'],
  '/disclosures': ['Disclosures', '公告与披露'],
  '/staff': ['Staff Portal', '员工入口'],
  '/about': ['About Umbrella', '关于保护伞公司'],
}

function storedLanguage(): Language {
  try {
    return localStorage.getItem('umbrella-language') === 'zh' ? 'zh' : 'en'
  } catch {
    return 'en'
  }
}

function Brand({ language }: { language: Language }) {
  return (
    <a className="site-brand" href="/" aria-label={localize(['Umbrella Corporation home', '保护伞公司首页'], language)}>
      <img src="/umbrella.svg" alt="" width="40" height="40" />
      <span><strong>UMBRELLA</strong><small>CORPORATION</small></span>
    </a>
  )
}

function SiteHeader({ language, onLanguage, pathname }: {
  language: Language
  onLanguage: (language: Language) => void
  pathname: string
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const t = (value: Translation) => localize(value, language)

  return (
    <header className="site-header">
      <div className="shell site-header-inner">
        <Brand language={language} />
        <nav className="site-navigation" id="site-navigation" aria-label={t(['Main navigation', '主导航'])} data-open={menuOpen}>
          {navigation.map(({ href, label }) => (
            <a key={href} href={href} aria-current={pathname === href || pathname.startsWith(href + '/') ? 'page' : undefined}>{t(label)}</a>
          ))}
        </nav>
        <div className="site-header-tools">
          <div className="site-languages" role="group" aria-label={t(['Language', '语言'])}>
            <button type="button" lang="en" aria-label="English" aria-pressed={language === 'en'} onClick={() => onLanguage('en')}>EN</button>
            <span aria-hidden="true">/</span>
            <button type="button" lang="zh-CN" aria-label="简体中文" aria-pressed={language === 'zh'} onClick={() => onLanguage('zh')}>中文</button>
          </div>
          <a className="site-staff-link" href="/staff" aria-current={pathname === '/staff' ? 'page' : undefined}>
            <LockKeyhole size={14} aria-hidden="true" />{t(['Staff Portal', '员工入口'])}
          </a>
          <button type="button" className="site-menu-button" aria-controls="site-navigation" aria-expanded={menuOpen} aria-label={t(['Menu', '菜单'])} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  )
}

function SiteFooter({ language, showPhotoCredit }: { language: Language; showPhotoCredit: boolean }) {
  const t = (value: Translation) => localize(value, language)

  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="site-footer-top">
          <Brand language={language} />
          <nav aria-label={t(['Footer navigation', '页脚导航'])}>
            <a href="/about">{t(['About Umbrella', '关于保护伞公司'])}</a>
            <a href="/disclosures">{t(['Disclosures', '公告与披露'])}</a>
            <a href="/staff">{t(['Staff Portal', '员工入口'])}</a>
          </nav>
        </div>
        <p>{t([
          'Unofficial Resident Evil fan project. Company information and documents are fictional.',
          '《生化危机》非官方同人项目。公司信息和文件均为虚构。',
        ])}</p>
        {showPhotoCredit ? <p>{t([
          'U.S. Army photo by Mike Walters. The appearance of U.S. Department of War (DoW) visual information does not imply or constitute DoW endorsement.',
          '照片由美国陆军摄影师 Mike Walters 拍摄。使用美国战争部（DoW）的影像资料不代表该部门的背书或认可。',
        ])}</p> : null}
      </div>
    </footer>
  )
}

function Home({ language }: { language: Language }) {
  const t = (value: Translation) => localize(value, language)

  return (
    <>
      <section className="shell home-hero" aria-labelledby="home-title">
        <div className="home-hero-lead">
          <h1 id="home-title">
            <span>{t(['Critical medicines.', '关键药品，'])}</span>
            <span>{t(['Continuous supply.', '持续供应。'])}</span>
          </h1>
          <div className="home-hero-copy">
            <p>{t([
              'We develop, manufacture and supply critical medicines for health systems. Our responsibility runs from clinical development through quality release and delivery.',
              '保护伞公司为医疗机构研发、生产和供应关键药品。从临床开发到批次放行和交付，我们对每一个环节负责。',
            ])}</p>
            <div className="hero-actions">
              <a className="site-button" href="/business">{t(['Explore our business', '了解业务'])}<ArrowUpRight size={17} aria-hidden="true" /></a>
              <a className="site-text-link" href="/disclosures">{t(['View disclosures', '查看公告与披露'])}<ArrowUpRight size={15} aria-hidden="true" /></a>
            </div>
          </div>
        </div>
        <figure className="home-photo">
          <div>
            <img
              src="/media/pharmaceutical-production.webp"
              alt={t(['Two technicians in protective clothing work at an enclosed station in a biopharmaceutical facility.', '两名身穿防护服的技术人员在生物制药设施的封闭工作台前作业。'])}
              width="1920" height="1082" fetchPriority="high"
            />
          </div>
          <figcaption>{t(['Biopharmaceutical production · Controlled workspace', '生物制药 · 受控作业区'])}</figcaption>
        </figure>
      </section>

      <section className="home-section shell" aria-labelledby="care-path-title">
        <div className="home-section-head">
          <h2 id="care-path-title">{t(['How a medicine reaches the hospital.', '一剂药如何抵达医院。'])}</h2>
          <p>{t(['One chain of responsibility, from clinical evidence to the hospital pharmacy.', '从临床证据到医院药房，每一步都有明确的责任。'])}</p>
        </div>
        <ol className="care-path">
          {carePath.map((step, index) => (
            <li key={step.href}>
              <a href={step.href}>
                <div className="care-path-step"><span>{String(index + 1).padStart(2, '0')}</span><ArrowUpRight size={19} aria-hidden="true" /></div>
                <h3>{t(step.title)}</h3>
                <p>{t(step.description)}</p>
              </a>
            </li>
          ))}
        </ol>
      </section>

      <section className="home-quality" aria-labelledby="home-quality-title">
        <div className="shell home-quality-inner">
          <div>
            <h2 id="home-quality-title">{t(['Quality & safety.', '质量与安全。'])}</h2>
            <p>{t(['Find safety information and raise a product concern for quality review.', '查询产品安全信息，或提交产品问题供质量团队审查。'])}</p>
          </div>
          <div className="home-quality-links">
            <a href="/disclosures?type=safety">{t(['View product safety information', '查看产品安全信息'])}<ArrowUpRight size={19} aria-hidden="true" /></a>
            <a href="/quality/report">{t(['Report a product concern', '报告产品问题'])}<ArrowUpRight size={19} aria-hidden="true" /></a>
          </div>
        </div>
      </section>

      <LatestDisclosures language={language} />
    </>
  )
}

function RouteContent({ pathname, language }: { pathname: string; language: Language }) {
  switch (pathname) {
    case '/': return <Home language={language} />
    case '/about': return <AboutCompany language={language} />
    case '/disclosures': return <Disclosures language={language} />
    case '/staff':
      return <Suspense fallback={<p className="shell site-loading" role="status">{localize(['Opening Staff Portal…', '正在打开员工入口…'], language)}</p>}><StaffPortal language={language} /></Suspense>
    case '/business':
    case '/research':
    case '/quality':
    case '/quality/report':
    case '/quality/contact':
      return <PublicPage pathname={pathname} language={language} />
    default:
      return <section className="shell inner-page-head"><h1>{localize(['Page not found.', '页面未找到。'], language)}</h1><a className="site-text-link" href="/">{localize(['Return home', '返回首页'], language)}<ArrowUpRight size={16} aria-hidden="true" /></a></section>
  }
}

export function App() {
  const [language, setLanguage] = useState(storedLanguage)
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/'
  const pathname = currentPath === '/' && window.location.hash === '#about' ? '/about' : currentPath

  useEffect(() => {
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en'
    document.title = localize(routeTitles[pathname] ?? ['Page not found', '页面未找到'], language) + ' | Umbrella Corporation'
    if (currentPath !== pathname) window.history.replaceState(window.history.state, '', pathname)
  }, [currentPath, language, pathname])

  function changeLanguage(next: Language) {
    setLanguage(next)
    try {
      localStorage.setItem('umbrella-language', next)
    } catch {
      // The selection still applies to this page.
    }
  }

  return (
    <div className="site">
      <a href="#main-content" className="site-skip">{localize(['Skip to content', '跳至主要内容'], language)}</a>
      <SiteHeader language={language} onLanguage={changeLanguage} pathname={pathname} />
      <main id="main-content" tabIndex={-1}>
        <RouteContent pathname={pathname} language={language} />
      </main>
      <SiteFooter language={language} showPhotoCredit={pathname === '/'} />
    </div>
  )
}

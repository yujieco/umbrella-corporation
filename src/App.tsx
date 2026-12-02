import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, ChevronRight, Clock3,
  Fingerprint, LockKeyhole, Menu, ShieldAlert, Volume2, VolumeX, X,
} from 'lucide-react'
import { LazyMotion, MotionConfig, domAnimation, m, useReducedMotion } from 'motion/react'
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { HeroGraphic } from './HeroGraphic'
import { PublicSections } from './PublicSections'

type Language = 'en' | 'zh'

const loadClassified = () => import('./Classified')
const Classified = lazy(() => loadClassified().then(({ Classified }) => ({ default: Classified })))

const publicNav = [
  ['heritage', 'About & Heritage', '关于与沿革'],
  ['pharmaceuticals', 'Pharmaceuticals', '制药产品'],
  ['research', 'Global R&D', '全球研发'],
  ['newsroom', 'Newsroom', '新闻中心'],
  ['careers', 'Careers', '人才招聘'],
] as const

const classifiedNav = [
  ['strains', 'Viral Strains', '病毒档案'],
  ['dossiers', 'B.O.W. Catalog', 'B.O.W. 档案'],
  ['sites', 'Black Sites', '机密设施'],
  ['security', 'U.S.S. / U.B.C.S.', 'U.S.S. / U.B.C.S.'],
] as const

const copy = {
  en: {
    skip: 'Skip to content',
    network: 'Corporate information network',
    masthead: 'Corporate archive',
    region: 'Raccoon City, USA',
    navigation: 'Main navigation',
    menu: 'Menu',
    language: 'Language',
    staff: 'Staff Portal',
    disconnect: 'Disconnect',
    mute: 'Mute interface sounds',
    unmute: 'Enable interface sounds',
    terminal: 'U.M.F.-013 Terminal',
    entering: 'Opening U.M.F.-013 archive…',
    heading: ['Our business', 'is life itself.'],
    introduction: 'For thirty years, Umbrella has brought advances in medical research into the daily lives of people around the world.',
    discover: 'Explore our company',
    releases: 'Latest news',
    imageLabel: 'Raccoon City Research Campus',
    photoRecord: 'Facilities Archive / 1998',
    market: 'NYSE • market bulletin',
    clock: 'Raccoon City • HQ clock',
    date: 'SEP 24, 1998',
    published: 'Corporate bulletin',
    footerLine: 'Preserving the health of the people.',
    rights: '© 1968–1998 Umbrella Corporation. All Rights Reserved.',
    notice: 'An unofficial, fictional Resident Evil fan project. All products, statements, and forms are part of the story.',
    top: 'Back to top',
    modalLabel: 'Personnel access',
    clearance: 'Staff clearance',
    modalCopy: 'Authenticate to open the Level 4 personnel archive.',
    passcode: 'Keycard passcode',
    placeholder: 'Enter access code',
    hint: 'Archive demo codes',
    authenticate: 'Authenticate',
    override: '[DEMO: OVERRIDE CLEARANCE LEVEL 4]',
    invalid: 'Access denied. Check the keycard passcode and try again.',
    close: 'Close staff clearance',
    breach: 'Containment lockdown',
  },
  zh: {
    skip: '跳至主要内容',
    network: '企业信息网',
    masthead: '企业档案',
    region: '美国 · 浣熊市',
    navigation: '主导航',
    menu: '菜单',
    language: '语言',
    staff: '员工门户',
    disconnect: '断开连接',
    mute: '关闭界面音效',
    unmute: '开启界面音效',
    terminal: 'U.M.F.-013 终端',
    entering: '正在打开 U.M.F.-013 档案…',
    heading: ['生命所系，', '使命所在。'],
    introduction: '三十年来，保护伞公司始终致力于将医学研究成果带入世界各地人们的日常生活。',
    discover: '了解保护伞公司',
    releases: '最新消息',
    imageLabel: '浣熊市研发园区',
    photoRecord: '设施档案 / 1998',
    market: '纽约证交所 · 行情简报',
    clock: '浣熊市 · 总部当地时间',
    date: '1998 年 9 月 24 日',
    published: '企业快讯',
    footerLine: '守护公众健康。',
    rights: '© 1968–1998 保护伞公司。保留所有权利。',
    notice: '《生化危机》非官方虚构同人项目。所有产品、声明和表单均为故事的一部分。',
    top: '返回顶部',
    modalLabel: '人员访问',
    clearance: '员工权限验证',
    modalCopy: '验证门禁凭证后即可进入第四级人员档案。',
    passcode: '门禁卡通行码',
    placeholder: '输入通行码',
    hint: '档案演示通行码',
    authenticate: '验证权限',
    override: '[演示：覆盖至第四级权限]',
    invalid: '访问被拒绝。请检查通行码后重试。',
    close: '关闭员工权限验证',
    breach: '收容封锁',
  },
}

const accessCodes = ['OSP-1968', 'BIRKIN-G']
const clockStart = Date.UTC(1998, 8, 24, 14, 42)
const hqFormatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'America/Chicago',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hourCycle: 'h23',
})

function getStoredPreference(key: string) {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

function storePreference(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    // The controls also work for the current session when storage is unavailable.
  }
}

function HeadquartersClock() {
  const [time, setTime] = useState(clockStart)

  useEffect(() => {
    const startedAt = performance.now()
    const tick = window.setInterval(() => {
      setTime(clockStart + performance.now() - startedAt)
    }, 1000)

    return () => window.clearInterval(tick)
  }, [])

  return <time dateTime={new Date(time).toISOString()}>{hqFormatter.format(time)} CDT</time>
}

function Brand({ language, onClick }: { language: Language; onClick: () => void }) {
  return (
    <button className="app-brand" type="button" onClick={onClick} aria-label={copy[language].top}>
      <span className="app-brand-mark"><img src="/umbrella.svg" width="39" height="39" alt="" /></span>
      <span className="app-brand-wordmark">
        <strong>UMBRELLA</strong>
        <span>CORPORATION</span>
      </span>
    </button>
  )
}

function PublicHero({ language }: { language: Language }) {
  const t = copy[language]

  return (
    <>
      <section className="app-hero shell" aria-labelledby="public-heading">
        <div className="app-hero-grid">
          <div className="app-hero-copy">
            <h1 id="public-heading">
              {t.heading[0]}<br /><span>{t.heading[1]}</span>
            </h1>
            <p>{t.introduction}</p>
            <div className="app-hero-actions">
              <a className="app-button app-button-solid" href="#heritage">
                {t.discover}<ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <a className="app-text-link" href="#newsroom">
                {t.releases}<ArrowDownRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
          <figure className="app-campus">
            <div className="app-campus-art">
              <HeroGraphic language={language} />
              <span className="app-campus-corner first" aria-hidden="true" />
              <span className="app-campus-corner last" aria-hidden="true" />
            </div>
            <figcaption className="app-campus-caption">
              <span><span className="app-campus-dot" aria-hidden="true" />{t.imageLabel}</span>
              <span>{t.photoRecord}</span>
            </figcaption>
          </figure>
        </div>
      </section>
      <div className="app-bulletins">
        <div className="shell app-bulletin-grid">
          <div className="app-bulletin app-market">
            <span className="app-bulletin-label"><span className="app-live-dot" />{t.market}</span>
            <span className="app-bulletin-value">UMB <span>+2.4% <ArrowUpRight size={14} aria-hidden="true" /></span></span>
          </div>
          <div className="app-bulletin">
            <span className="app-bulletin-label"><Clock3 size={13} aria-hidden="true" />{t.clock}</span>
            <span className="app-bulletin-value"><span>{t.date}</span><HeadquartersClock /></span>
          </div>
          <a className="app-bulletin app-bulletin-link" href="#newsroom">
            <span className="app-bulletin-label">{t.published}</span>
            <span className="app-bulletin-value">{t.releases}<ArrowRight size={18} aria-hidden="true" /></span>
          </a>
        </div>
      </div>
    </>
  )
}

function AccessDialog({ language, onClose, onAuthorize }: {
  language: Language
  onClose: () => void
  onAuthorize: () => void
}) {
  const t = copy[language]
  const dialog = useRef<HTMLDialogElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const [invalid, setInvalid] = useState(false)

  useEffect(() => {
    const element = dialog.current
    const trigger = document.activeElement
    element?.showModal()
    input.current?.focus()

    return () => {
      element?.close()
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus({ preventScroll: true })
    }
  }, [])

  function authenticate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const value = new FormData(event.currentTarget).get('passcode')
    if (typeof value === 'string' && accessCodes.includes(value.trim().toUpperCase())) {
      onAuthorize()
      return
    }
    setInvalid(true)
    input.current?.focus()
  }

  return (
    <dialog
      ref={dialog}
      className="app-dialog"
      aria-labelledby="clearance-title"
      aria-describedby="clearance-description"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.currentTarget === event.target) onClose()
      }}
    >
      <div className="app-dialog-panel">
        <div className="app-dialog-chrome">
          <span><span className="app-live-dot" />U.M.F.-013 / {t.modalLabel}</span>
          <button className="app-icon-button" type="button" onClick={onClose} aria-label={t.close}>
            <X size={19} aria-hidden="true" />
          </button>
        </div>
        <div className="app-dialog-content">
          <Fingerprint size={34} strokeWidth={1.35} aria-hidden="true" />
          <h2 id="clearance-title">{t.clearance}</h2>
          <p id="clearance-description">{t.modalCopy}</p>
          <form onSubmit={authenticate}>
            <label htmlFor="keycard">{t.passcode}</label>
            <input
              id="keycard"
              ref={input}
              name="passcode"
              type="password"
              placeholder={t.placeholder}
              autoComplete="off"
              spellCheck={false}
              aria-invalid={invalid}
              aria-describedby={invalid ? 'keycard-hint keycard-error' : 'keycard-hint'}
              onChange={() => setInvalid(false)}
            />
            <span className="app-dialog-hint" id="keycard-hint">{t.hint} <code>OSP-1968</code> / <code>BIRKIN-G</code></span>
            {invalid ? <p className="app-dialog-error" id="keycard-error" role="alert">{t.invalid}</p> : null}
            <button className="app-button app-button-solid" type="submit">
              {t.authenticate}<ChevronRight size={17} aria-hidden="true" />
            </button>
          </form>
          <button className="app-override" type="button" onClick={onAuthorize}>{t.override}</button>
        </div>
      </div>
    </dialog>
  )
}

export function App() {
  const [language, setLanguage] = useState<Language>(() => getStoredPreference('umbrella-language') === 'zh' ? 'zh' : 'en')
  const [audioEnabled, setAudioEnabled] = useState(() => getStoredPreference('umbrella-audio') === 'on')
  const [classified, setClassified] = useState(false)
  const [portalOpen, setPortalOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [transition, setTransition] = useState(false)
  const logoClicks = useRef({ count: 0, time: 0 })
  const sound = useRef<AudioContext | null>(null)
  const main = useRef<HTMLElement>(null)
  const focusMainOnSwitch = useRef(false)
  const reduceMotion = useReducedMotion()
  const t = copy[language]
  const navigation = classified ? classifiedNav : publicNav

  useEffect(() => {
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en'
    document.title = classified
      ? `U.M.F.-013 — ${t.terminal.replace('U.M.F.-013 ', '')}`
      : `Umbrella Corporation — ${t.masthead}`
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', classified ? '#07090c' : '#f4f6f8')
  }, [classified, language, t.masthead, t.terminal])

  useEffect(() => {
    if (!focusMainOnSwitch.current) return
    focusMainOnSwitch.current = false
    window.scrollTo({ top: 0, behavior: 'instant' })
    main.current?.focus({ preventScroll: true })
  }, [classified])

  useEffect(() => {
    if (!transition) return
    const handle = window.setTimeout(() => setTransition(false), 330)
    return () => window.clearTimeout(handle)
  }, [transition])

  function playSound(kind: 'click' | 'alert', enabled = audioEnabled) {
    if (!enabled || typeof AudioContext === 'undefined') return

    try {
      const context = sound.current ?? new AudioContext()
      sound.current = context
      if (context.state === 'suspended') void context.resume().catch(() => {})
      const now = context.currentTime
      const tones = kind === 'alert' ? [155, 118] : [600]

      tones.forEach((frequency, index) => {
        const start = now + index * 0.135
        const end = start + (kind === 'alert' ? 0.25 : 0.065)
        const oscillator = context.createOscillator()
        const volume = context.createGain()
        oscillator.type = kind === 'alert' ? 'triangle' : 'sine'
        oscillator.frequency.value = frequency
        volume.gain.setValueAtTime(0.0001, start)
        volume.gain.exponentialRampToValueAtTime(kind === 'alert' ? 0.045 : 0.024, start + 0.012)
        volume.gain.exponentialRampToValueAtTime(0.0001, end)
        oscillator.connect(volume).connect(context.destination)
        oscillator.start(start)
        oscillator.stop(end + 0.02)
      })
    } catch {
      // The interface remains usable when Web Audio is blocked.
    }
  }

  function chooseLanguage(value: Language) {
    playSound('click')
    setLanguage(value)
    storePreference('umbrella-language', value)
  }

  function toggleAudio() {
    const enabled = !audioEnabled
    setAudioEnabled(enabled)
    storePreference('umbrella-audio', enabled ? 'on' : 'off')
    if (enabled) {
      playSound('click', true)
    } else if (sound.current) {
      void sound.current.suspend().catch(() => {})
    }
  }

  function openPortal() {
    void loadClassified().catch(() => {})
    playSound('click')
    setMenuOpen(false)
    setPortalOpen(true)
  }

  function switchMode(next: boolean) {
    playSound(next ? 'alert' : 'click')
    setPortalOpen(false)
    setMenuOpen(false)
    if (location.hash) history.replaceState(history.state, '', location.pathname + location.search)
    focusMainOnSwitch.current = true
    setClassified(next)
    setTransition(next && !reduceMotion)
  }

  function activateBrand() {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' })
    setMenuOpen(false)
    if (classified) return

    const now = performance.now()
    const count = now - logoClicks.current.time > 1900 ? 1 : logoClicks.current.count + 1
    logoClicks.current = { count, time: now }
    if (count === 5) {
      logoClicks.current.count = 0
      openPortal()
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation}>
        <div className="app min-h-dvh" data-mode={classified ? 'classified' : 'public'} lang={language === 'zh' ? 'zh-CN' : 'en'}>
          <a className="app-skip-link" href="#main-content">{t.skip}</a>
          <div className="app-network">
            <div className="shell app-network-inner">
              <span><span className="app-live-dot" />{classified ? t.terminal : t.network}</span>
              <span>{classified ? t.breach : t.region}<span className="app-network-divider" />{t.date}</span>
            </div>
          </div>
          <header className="app-header">
            <div className="shell app-header-row">
              <Brand language={language} onClick={activateBrand} />
              <nav id="primary-navigation" className="app-nav" data-open={menuOpen} aria-label={t.navigation}>
                {navigation.map(([id, en, zh]) => (
                  <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{language === 'zh' ? zh : en}</a>
                ))}
              </nav>
              <div className="app-header-actions">
                <div className="app-language" role="group" aria-label={t.language}>
                  <button type="button" lang="en" aria-label="English" aria-pressed={language === 'en'} onClick={() => chooseLanguage('en')}>EN</button>
                  <span aria-hidden="true">/</span>
                  <button type="button" lang="zh-CN" aria-label="简体中文" aria-pressed={language === 'zh'} onClick={() => chooseLanguage('zh')}>中文</button>
                </div>
                <button
                  className="app-icon-button app-audio"
                  type="button"
                  aria-label={audioEnabled ? t.mute : t.unmute}
                  title={audioEnabled ? t.mute : t.unmute}
                  onClick={toggleAudio}
                >
                  {audioEnabled ? <Volume2 size={17} aria-hidden="true" /> : <VolumeX size={17} aria-hidden="true" />}
                </button>
                <button type="button" className="app-staff" onClick={classified ? () => switchMode(false) : openPortal} aria-haspopup={classified ? undefined : 'dialog'}>
                  {classified ? <ShieldAlert size={16} aria-hidden="true" /> : <LockKeyhole size={15} aria-hidden="true" />}
                  {classified ? t.disconnect : t.staff}
                </button>
                <button type="button" className="app-icon-button app-menu" aria-label={t.menu} aria-controls="primary-navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
                  {menuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
                </button>
              </div>
            </div>
          </header>

          <main id="main-content" ref={main} tabIndex={-1}>
            <m.div
              key={String(classified)}
              initial={reduceMotion ? false : { opacity: 0.5, y: 7 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.26, ease: 'easeOut' }}
            >
              {classified ? (
                <Suspense fallback={<div className="shell app-loading" role="status">{t.entering}</div>}>
                  <Classified language={language} onExit={() => switchMode(false)} />
                </Suspense>
              ) : (
                <>
                  <PublicHero language={language} />
                  <PublicSections language={language} />
                </>
              )}
            </m.div>
          </main>

          <footer className="app-footer">
            <div className="shell">
              <div className="app-footer-main">
                <div>
                  <Brand language={language} onClick={activateBrand} />
                  <p>{t.footerLine}</p>
                </div>
                <button className="app-icon-button app-footer-top" type="button" onClick={() => window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' })} aria-label={t.top}>
                  <ArrowDown size={19} aria-hidden="true" />
                </button>
              </div>
              <div className="app-footer-bottom">
                <div><p>{t.rights}</p><p>{t.notice}</p></div>
                <code>SYS-ID: UMF-013 // RED QUEEN KERNEL</code>
              </div>
            </div>
          </footer>

          {portalOpen ? <AccessDialog language={language} onClose={() => setPortalOpen(false)} onAuthorize={() => switchMode(true)} /> : null}
          {transition ? <div className="app-lockdown" aria-hidden="true"><span /></div> : null}
        </div>
      </LazyMotion>
    </MotionConfig>
  )
}

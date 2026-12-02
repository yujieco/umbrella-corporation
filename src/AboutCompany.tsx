import { ArrowDownRight } from 'lucide-react'
import { useState } from 'react'

type Language = 'en' | 'zh'

const filmFile = '/media/umbrella-sc-about-film.mp4'

const copy = {
  en: {
    title: 'About Umbrella',
    introduction: 'Umbrella began as a pharmaceutical research company in 1968. Today our teams develop medicines, run clinical research programs, and work with regional partners to keep treatments available.',
    history: 'Read how our business connects clinical development, manufacturing and hospital delivery.',
    archive: 'Explore our business',
    film: 'Company introduction',
    fallback: 'The film could not play here.',
    openFilm: 'Open the company film',
  },
  zh: {
    title: '关于保护伞公司',
    introduction: '保护伞公司于 1968 年以制药研发起家。今天，我们持续研发药物、开展临床研究，并与各地区的合作伙伴一起保障药品供应。',
    history: '了解公司的临床开发、生产和医疗机构交付如何衔接。',
    archive: '了解业务',
    film: '企业介绍短片',
    fallback: '当前播放器无法播放短片。',
    openFilm: '打开企业短片',
  },
}

export function AboutCompany({ language }: { language: Language }) {
  const t = copy[language]
  const [failed, setFailed] = useState(false)

  return (
    <section className="app-about" id="about" aria-labelledby="company-heading">
      <div className="shell app-about-grid">
        <div className="app-about-copy">
          <h1 id="company-heading">{t.title}</h1>
          <p>{t.introduction}</p>
          <p>{t.history}</p>
          <a className="app-text-link" href="/business">{t.archive}<ArrowDownRight size={16} aria-hidden="true" /></a>
        </div>
        <figure className="app-about-film">
          <video
            aria-label={t.film}
            controls
            playsInline
            preload="none"
            poster="/media/umbrella-sc-about-poster.avif"
            src={filmFile}
            onError={() => setFailed(true)}
          >
            <track kind="captions" src="/media/captions-en.a56c3f66cd.vtt" srcLang="en" label="English" default />
          </video>
          {failed ? (
            <p className="app-film-message" role="status">
              {t.fallback} <a href={filmFile}>{t.openFilm}</a>
            </p>
          ) : null}
          <figcaption>{t.film}</figcaption>
        </figure>
      </div>
    </section>
  )
}

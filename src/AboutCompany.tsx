import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

type Language = 'en' | 'zh'

const filmFile = '/media/umbrella-company-film.mp4'

const copy = {
  en: {
    title: 'About Umbrella',
    introduction: 'Umbrella began as a pharmaceutical research company in 1968. Today our teams develop medicines, run clinical research programs, and work with regional partners to keep treatments available.',
    history: 'The Raccoon City facility records belong to an earlier chapter. They are part of the public archive of our first three decades.',
    archive: 'Read our history',
    film: 'Company introduction',
    transcript: 'Read the film transcript',
    scenes: [
      'Raccoon City, 1998. Below the research campus, a laboratory remains lit after dark.',
      'Beyond the observation corridor, rows of samples sit behind closed doors. The facility records remain.',
      'In the present day, light fills a new laboratory. Umbrella develops medicines and supports the people who deliver care.',
    ],
    fallback: 'The film could not play here.',
    openFilm: 'Open the company film',
    reference: 'View the reference film on umbrella.sc',
  },
  zh: {
    title: '关于保护伞公司',
    introduction: '保护伞公司于 1968 年以制药研发起家。今天，我们持续研发药物、开展临床研究，并与各地区的合作伙伴一起保障药品供应。',
    history: '浣熊市的设施记录属于公司较早的一段历史，现已收录在成立最初三十年的公开档案中。',
    archive: '回顾公司沿革',
    film: '企业介绍短片',
    transcript: '阅读短片文字说明',
    scenes: [
      '浣熊市，1998 年。夜幕降临，研发园区地下的实验室依然亮着灯。',
      '观察走廊深处，成排样本锁在门后。设施记录依然留存。',
      '如今，一间新的实验室洒满光线。保护伞公司持续研发药物，并支持一线医疗工作者。',
    ],
    fallback: '当前播放器无法播放短片。',
    openFilm: '打开企业短片',
    reference: '在 umbrella.sc 查看参考短片',
  },
}

export function AboutCompany({ language }: { language: Language }) {
  const t = copy[language]
  const video = useRef<HTMLVideoElement>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const tracks = video.current?.textTracks
    if (!tracks) return

    const selectedLanguage = language === 'zh' ? 'zh-CN' : 'en'
    for (const track of Array.from(tracks)) {
      track.mode = track.language === selectedLanguage ? 'showing' : 'disabled'
    }
  }, [language])

  return (
    <section className="public-section app-about" id="about" aria-labelledby="company-heading">
      <div className="shell app-about-grid">
        <div className="app-about-copy">
          <h2 id="company-heading">{t.title}</h2>
          <p>{t.introduction}</p>
          <p>{t.history}</p>
          <a className="app-text-link" href="#heritage">{t.archive}<ArrowDownRight size={16} aria-hidden="true" /></a>
        </div>
        <figure className="app-about-film">
          <video
            ref={video}
            aria-label={t.film}
            controls
            playsInline
            preload="none"
            poster="/media/umbrella-company-film-poster.webp"
            src={filmFile}
            onError={() => setFailed(true)}
          >
            <track kind="captions" label="English" srcLang="en" src="/media/umbrella-company-film-en.vtt" default={language === 'en'} />
            <track kind="captions" label="简体中文" srcLang="zh-CN" src="/media/umbrella-company-film-zh.vtt" default={language === 'zh'} />
          </video>
          {failed ? (
            <p className="app-film-message" role="status">
              {t.fallback} <a href={filmFile}>{t.openFilm}</a>
            </p>
          ) : null}
          <figcaption>
            <span>{t.film}</span>
            <a href="https://umbrella.sc/about" target="_blank" rel="noreferrer">{t.reference}<ArrowUpRight size={14} aria-hidden="true" /></a>
          </figcaption>
          <details className="app-film-transcript">
            <summary>{t.transcript}</summary>
            {t.scenes.map((scene) => <p key={scene}>{scene}</p>)}
          </details>
        </figure>
      </div>
    </section>
  )
}

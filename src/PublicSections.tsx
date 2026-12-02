import { ArrowRight, ArrowUpRight, BriefcaseBusiness, CircleCheck, Globe2, MapPin, Plus } from 'lucide-react'
import { useState, type FormEvent, type ReactNode } from 'react'
import './public.css'

type Language = 'en' | 'zh'
type Translation = readonly [en: string, zh: string]
const translate = (value: Translation, language: Language) => value[language === 'zh' ? 1 : 0]

const milestones = [
  { year: '1968', tag: ['The foundation', '公司创立'], title: ['A company founded on a promise.', '以承诺立业。'], description: ['Oswell E. Spencer, James Marcus, and Edward Ashford established Umbrella with a shared belief that medical discovery could improve everyday life.', '奥斯威尔·E·斯宾塞、詹姆斯·马库斯和爱德华·阿什福德共同创立保护伞公司，坚信医学发现能够改善人们的日常生活。'] },
  { year: '1978', tag: ['Research expands', '拓展研发'], title: ['A new home for discovery.', '为科学探索开辟新空间。'], description: ['Our Arklay campus brought research teams together in one setting, with dedicated facilities for the study of cellular health.', '阿克雷园区将多支团队汇集在同一地点，设立专门设施研究细胞健康。'] },
  { year: '1988', tag: ['Local investment', '投资本地'], title: ['Growing with Raccoon City.', '与浣熊市共同成长。'], description: ['Umbrella expanded its research infrastructure and invested in local services across the Raccoon City area.', '保护伞公司在浣熊市扩建研发设施，并为当地公共服务提供投资。'] },
  { year: '1991', tag: ['Clinical research', '临床研究'], title: ['The next generation of research.', '开启新一代研究。'], description: ['Under Dr. William Birkin, our cellular research program opened new lines of inquiry into tissue renewal.', '在威廉·柏金博士的带领下，我们的细胞研究项目开辟了组织更新方面的新方向。'] },
  { year: '1998', tag: ['Community care', '关怀社区'], title: ['Three decades of service.', '三十年服务社区。'], description: ['As Umbrella marks its thirtieth year, our community teams are working with local officials to support residents of Raccoon City.', '值此公司成立三十周年之际，我们的社区团队正与地方机构合作，为浣熊市居民提供支持。'] },
] as const

const products = [
  { name: 'Aqua Cure', category: ['Dermatology', '皮肤护理'], format: ['Topical cream', '外用乳霜'], description: ['A skin-care cream developed through our cellular repair research. A cornerstone of the Umbrella consumer range.', '源自细胞修复研究的护肤乳霜，是保护伞公司消费品系列的代表产品。'], code: 'AC–01', color: '#97152b', shape: 'tube' },
  { name: 'Safsprin', category: ['Pain relief', '疼痛管理'], format: ['Tablets', '片剂'], description: ['Our flagship analgesic, designed for the consumer health portfolio and distributed through retail pharmacies.', '我们的旗舰镇痛产品，归属消费健康产品线，经由零售药房供应。'], code: 'SF–02', color: '#30566a', shape: 'box' },
  { name: 'Adravil', category: ['Cardiovascular', '心血管'], format: ['Clinical tablets', '临床用片剂'], description: ['A cardiovascular product developed by our clinical therapeutics division for its specialist portfolio.', '临床治疗事业部为专业产品组合开发的心血管产品。'], code: 'AD–03', color: '#583c70', shape: 'box' },
  { name: 'Uspirim', category: ['Anti-inflammatory', '抗炎'], format: ['Clinical capsules', '临床用胶囊'], description: ['A product from our inflammation research portfolio, developed for clinical distribution.', '来自炎症研究产品线，面向临床渠道开发。'], code: 'US–04', color: '#4c6352', shape: 'bottle' },
  { name: 'Valtirin', category: ['Antiviral research', '抗病毒研究'], format: ['Research collection', '科研样品'], description: ['A broad-spectrum antiviral candidate in the Umbrella research portfolio, under evaluation by our clinical division.', '保护伞公司研发组合中的广谱抗病毒候选产品，由临床事业部进行评估。'], code: 'VT–05', color: '#755225', shape: 'bottle' },
] as const

type Product = (typeof products)[number]

const locations = [
  { city: ['Raccoon City', '浣熊市'], country: ['UNITED STATES', '美国'], type: ['Historic research campus', '历史研发园区'], description: ['The former North American headquarters. Its September 1998 facility records are held in the public archive.', '保护伞公司原北美总部。1998 年 9 月的设施记录现存于公开档案。'], code: 'US / RC–01', x: 220, y: 141 },
  { city: ['Paris', '巴黎'], country: ['FRANCE', '法国'], type: ['European branch', '欧洲分部'], description: ['The regional office coordinating clinical partnerships and distribution across Europe.', '负责协调欧洲各地临床合作与产品分销的区域办公室。'], code: 'FR / PA–02', x: 459, y: 115 },
  { city: ['Tokyo', '东京'], country: ['JAPAN', '日本'], type: ['Asia-Pacific office', '亚太办公室'], description: ['Home to our Japan office and a key point of contact for Asia-Pacific research partnerships.', '日本办公室所在地，也是亚太研究合作的重要联络点。'], code: 'JP / TK–03', x: 758, y: 147 },
] as const

const releases = [
  { iso: '1998-09-24', date: ['SEP 24, 1998', '1998 年 9 月 24 日'], topic: ['Public health', '公共卫生'], headline: ['Umbrella reaffirms its commitment to Raccoon City public health', '保护伞公司重申对浣熊市公共卫生的承诺'], body: ['As part of its thirtieth anniversary, Umbrella announced funding for neighborhood clinics and extended hours at community information desks. Our local office will work with city officials to direct support where it is needed most.', '值此公司成立三十周年之际，保护伞公司宣布为社区诊所提供资金，并延长社区信息服务台的开放时间。本地办公室将与市政机构合作，把援助送到最需要的地方。'] },
  { iso: '1998-09-19', date: ['SEP 19, 1998', '1998 年 9 月 19 日'], topic: ['Community advisory', '社区公告'], headline: ['Statement on Arklay Mountain water advisories', '关于阿克雷山区用水公告的声明'], body: ['Umbrella is assisting local authorities with routine monitoring following advisories near the Arklay watershed. Residents should follow instructions from municipal authorities. Scheduled tours of the research campus have been postponed.', '阿克雷流域附近发布用水公告后，保护伞公司正协助地方机构开展例行监测。请居民遵循市政机构的指引。研发园区原定的参观活动已延期。'] },
  { iso: '1998-09-08', date: ['SEP 08, 1998', '1998 年 9 月 8 日'], topic: ['Corporate news', '企业新闻'], headline: ['Umbrella establishes a new scholarship for clinical sciences', '保护伞公司设立临床科学奖学金'], body: ['The 1998 program will fund clinical science students in the Raccoon City area. Recipients will be invited to attend a research open day at one of Umbrella’s regional facilities.', '1998 年的奖学金项目将资助浣熊市地区的临床科学学生。获奖者将受邀参加保护伞公司区域研究设施的开放日活动。'] },
] as const

function PublicHeading({ label, title, description }: { label: string; title: string; description: string }) {
  return (
    <div className="public-heading">
      <div>
        <p className="public-kicker">{label}</p>
        <h2>{title}</h2>
      </div>
      <p className="public-heading-description">{description}</p>
    </div>
  )
}

function Heritage({ language }: { language: Language }) {
  const [selected, setSelected] = useState(0)
  const milestone = milestones[selected]!
  const t = (value: Translation) => translate(value, language)
  return (
    <section className="public-section" id="heritage">
      <div className="shell">
        <PublicHeading label={t(['1968–1998 archive', '1968–1998 年档案'])} title={t(['The first thirty years.', '最初的三十年。'])} description={t(['From our founding in 1968 to the Raccoon City records of 1998, revisit the milestones that shaped Umbrella.', '从 1968 年创立到 1998 年浣熊市档案，回顾保护伞公司早期的重要里程碑。'])} />
        <div className="public-timeline" role="group" aria-label={t(['Explore by year', '按年份探索'])}>
          {milestones.map((entry, index) => (
            <button key={entry.year} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>
              <span className="public-timeline-year">{entry.year}</span>
              <span className="public-timeline-tag">{t(entry.tag)}</span>
            </button>
          ))}
        </div>
        <div className="public-timeline-panel" aria-live="polite" aria-atomic="true">
          <div className="public-timeline-copy">
            <p className="public-metadata">{t(['Corporate archives', '企业档案'])} / {milestone.year}</p>
            <h3>{t(milestone.title)}</h3>
            <p>{t(milestone.description)}</p>
          </div>
          <div className="public-timeline-art" aria-hidden="true">
            <svg viewBox="0 0 420 150" fill="none" preserveAspectRatio="xMidYMid slice">
              <defs>
                <pattern id="public-archive-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" stroke="currentColor" opacity=".13" /></pattern>
              </defs>
              <path fill="url(#public-archive-grid)" d="M0 0h420v150H0z" />
              <path d="M14 39V14h25m342 0h25v25M14 111v25h25m342 0h25v-25M7 75h21m364 0h21M210 3v21m0 102v21" stroke="currentColor" opacity=".55" />
              <circle cx="210" cy="75" r="105" stroke="currentColor" opacity=".18" />
              <circle cx="210" cy="75" r="61" stroke="currentColor" opacity=".18" />
            </svg>
            <span>{milestone.year}</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function PackageDrawing({ product }: { product: Product }) {
  let packaging: ReactNode
  switch (product.shape) {
    case 'tube':
      packaging = <><path d="M77 41h86l-11 66h-64z" fill="#fff" /><path d="M80 48h80l-2 11H82z" fill={product.color} stroke="none" /><path d="M93 107h54v11H93z" fill="#d4dce2" /><path d="M89 76h66m-64 12h62" opacity=".26" /></>
      break
    case 'box':
      packaging = <><path d="m164 50 18-11v54l-18 11" fill="#dce3e7" /><path d="m58 50 18-11h106l-18 11" fill="#fff" /><path d="M58 50h106v54H58z" fill="#fff" /><path d="M59 54h104v12H59z" fill={product.color} stroke="none" /><path d="M67 89h88m-88 6h61" opacity=".23" /></>
      break
    case 'bottle':
      packaging = <><path d="M98 43h44v12l10 12v40a7 7 0 0 1-7 7H95a7 7 0 0 1-7-7V67l10-12z" fill="#fff" /><path d="M96 38h48v14H96z" fill="#dce3e7" /><path d="M89 68h62v10H89z" fill={product.color} stroke="none" /><path d="M89 96h62" opacity=".25" /></>
      break
  }
  return (
    <svg className="public-package-art" viewBox="0 0 240 134" fill="none" aria-hidden="true">
      <path d="M14 28V14h14m184 0h14v14M14 106v14h14m184 0h14v-14" stroke="#b8c5ce" />
      <path d="M28 114h184" stroke="#c7d2da" strokeDasharray="3 3" />
      <ellipse cx="120" cy="114" rx="69" ry="5" fill="#203343" opacity=".08" />
      <g stroke="#6c808d" strokeWidth="1" strokeLinejoin="round">{packaging}</g>
      <text x={product.shape === 'box' ? 109 : 120} y={product.shape === 'tube' ? 73 : 87} fill={product.color} fontFamily="Arial, sans-serif" fontSize={product.shape === 'bottle' ? 9 : 12} fontWeight="bold" textAnchor="middle">{product.name}</text>
    </svg>
  )
}

function Pharmaceuticals({ language }: { language: Language }) {
  const [selected, setSelected] = useState(0)
  const product = products[selected]!
  const t = (value: Translation) => translate(value, language)
  return (
    <section className="public-section public-section-wash" id="pharmaceuticals">
      <div className="shell">
        <PublicHeading label={t(['Pharmaceuticals', '医药产品'])} title={t(['Care for everyday life.', '为日常生活提供呵护。'])} description={t(['Explore the 1998 portfolio, from familiar products at your local pharmacy to our clinical research programs.', '探索 1998 年的产品组合，从社区药房的常见产品到我们的临床研发项目。'])} />
        <div className="public-products" role="group" aria-label={t(['Product profiles', '产品档案'])}>
          {products.map((entry, index) => (
            <button className="public-product" key={entry.code} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>
              <span className="public-product-art">
                <span>{entry.code}</span>
                <PackageDrawing product={entry} />
              </span>
              <span className="public-product-label"><span>{entry.name}</span><ArrowUpRight size={16} aria-hidden="true" /></span>
              <span className="public-product-category">{t(entry.category)}</span>
            </button>
          ))}
        </div>
        <div className="public-product-detail" aria-live="polite" aria-atomic="true">
          <div><span className="public-metadata">{t(['Product profile', '产品档案'])} / {product.code}</span><h3>{product.name}</h3></div>
          <p>{t(product.description)}</p>
          <div><span className="public-metadata">{t(['Format', '产品形式'])}</span><span className="public-detail-format">{t(product.format)}</span></div>
        </div>
      </div>
    </section>
  )
}

function MapArtwork() {
  return (
    <svg className="public-map-svg" aria-hidden="true" focusable="false" viewBox="0 0 900 362" preserveAspectRatio="none" fill="none">
      <defs>
        <pattern id="public-map-grid" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M0 30V0h30" stroke="#b8c6cf" opacity=".38" /></pattern>
        <pattern id="public-map-hatch" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 4 4 0" stroke="#b5c4cf" opacity=".46" /></pattern>
      </defs>
      <path fill="url(#public-map-grid)" d="M0 0h900v362H0z" />
      <g fill="#dce5eb" stroke="#9fb1bf" strokeWidth="1.15" strokeLinejoin="round">
        <path d="m46 89 28-21 58-11 20-17 40 6 24-10 36 11 29-6 48 20 6 16-28 15-24-4-12 12 12 13-7 16-26 8-9 22-19 7-22 23-6 24-14-7 2-13-14-14-20-13-14-24-25-17-29-14-16-1-7-12 13-13-29 3z" />
        <path d="m175 179 17 15 9 13 22 4 5 12 19 10 2 12-17-5-10-12-23-8-11-19-11-9z" />
        <path d="m239 223 30-9 17 7 16 16 27 10-6 23-18 17-12 21-14 7-7 24-10 6-9-30-12-19-10-27-8-19z" />
        <path d="m322 43 33-14 56 3 15 13-11 18-28 11-13 26-20-5 2-17-22-15z" />
        <path d="m414 129 15-12-4-9 14-8 7-16 13 3 7-15 15-12 22 8 26-12 24 5 25-12 49 7 34-8 44 10 51 3 24 16 23 5 36 14-22 9-24-3-13 10-20 2-23-9-15 10-15 12 16 13-13 13-12-2 3-13-16 6-3 20-16 10-5 19-15 4-13-10-3-22-16 8-14 20-10 8-17-28-20-9-10 15-16-9-18-24-15 2-18-20-23 7-18 3-20-6-13 16-23-6-13-11-18-2z" />
        <path d="m432 158 23-10 23 5 22 18 17 5 11 13 24 3 6 14-27 25-9 26-22 34-17-1-16-31-2-28-10-11-20-3-13-24 4-18z" />
        <path d="m574 242 6-2-2 24-9 15-4-5zM715 223l19 5 11 12 15 1 6 5-27-1-12-9-12-3zM742 265l19-9 16 4 22-12 15 3 13 23 17 15-6 21-20 1-12-11-23 2-11-1-21 7-16-8zM853 304l11-4 4 10-11 12-8-3zM397 117l5-13 12-8 7 11-9 13zM760 138l8-13 5 2-4 15-14 11-5-3z" />
      </g>
      <path d="M220 141Q325 65 459 115T758 147" stroke="#c8102e" strokeDasharray="4 5" strokeOpacity=".52" vectorEffect="non-scaling-stroke" />
      <path d="M0 181h900M450 0v362" stroke="#9fb1bf" strokeOpacity=".32" />
      <g stroke="#91a5b4"><path d="M18 27v-9h9m846 0h9v9M18 335v9h9m846 0h9v-9" /></g>
    </svg>
  )
}

function GlobalResearch({ language }: { language: Language }) {
  const [selected, setSelected] = useState(0)
  const site = locations[selected]!
  const t = (value: Translation) => translate(value, language)
  return (
    <section className="public-section" id="research">
      <div className="shell">
        <PublicHeading label={t(['Global R&D', '全球研发'])} title={t(['A global research network.', '全球研发网络。'])} description={t(['Select an office on the map to see how our teams serve communities across three regions.', '选择地图上的办公室，了解我们在三个地区开展的工作。'])} />
        <div className="public-research">
          <div className="public-map" aria-label={t(['Interactive world map', '交互式世界地图'])} role="group">
            <MapArtwork />
            {locations.map((location, index) => (
              <button key={location.code} type="button" className="public-map-pin" aria-label={t(location.city)} aria-pressed={index === selected} onClick={() => setSelected(index)} style={{ left: `${location.x / 9}%`, top: `${location.y / 3.62}%` }}>
                <span className="public-pin-dot" /><span className="public-pin-label">{t(location.city)}</span>
              </button>
            ))}
            <span className="public-map-caption"><Globe2 size={15} aria-hidden="true" /> {t(['Global operations directory', '全球业务目录'])}</span>
          </div>
          <div className="public-location" aria-live="polite" aria-atomic="true">
            <div className="public-location-meta"><MapPin size={19} aria-hidden="true" /><span className="public-metadata">{site.code}</span></div>
            <p className="public-metadata">{t(site.country)}</p>
            <h3>{t(site.city)}</h3>
            <p className="public-location-type">{t(site.type)}</p>
            <p>{t(site.description)}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Newsroom({ language }: { language: Language }) {
  const t = (value: Translation) => translate(value, language)
  return (
    <section className="public-section public-section-wash" id="newsroom">
      <div className="shell">
        <PublicHeading label={t(['Newsroom', '新闻中心'])} title={t(['From the press archive.', '新闻档案。'])} description={t(['Corporate announcements and community notices published in September 1998.', '浏览保护伞公司 1998 年 9 月发布的企业新闻和社区公告。'])} />
        <div className="public-releases">
          {releases.map((release) => (
            <details key={release.iso} name="public-releases">
              <summary>
                <span className="public-release-meta"><time dateTime={release.iso}>{t(release.date)}</time><span>{t(release.topic)}</span></span>
                <h3>{t(release.headline)}</h3>
                <span className="public-release-plus"><Plus size={21} aria-hidden="true" /></span>
              </summary>
              <div className="public-release-body">{t(release.body)}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

const outcomes = {
  cosmetics: { title: ['Consumer Cosmetics Division', '消费化妆品事业部'], body: ['Your profile has been assigned to the Consumer Cosmetics Division for a simulated hiring review.', '你的资料已分配至消费化妆品事业部进行模拟招聘审核。'], code: 'COS / 98' },
  subject: { title: ['Test Subject', '测试对象'], body: ['Your profile has been routed to an internal research queue. The assignment details require staff clearance.', '你的资料已转入内部研究队列。查看分配详情需要员工权限。'], code: 'RS / 98' },
  security: { title: ['U.B.C.S. Conscript', 'U.B.C.S. 征召人员'], body: ['Your profile has been referred to the U.B.C.S. personnel desk. Further instructions are restricted to internal systems.', '你的资料已转交 U.B.C.S. 人事部门。后续指示仅在内部系统中可见。'], code: 'SEC / 98' },
} satisfies Record<string, { title: Translation; body: Translation; code: string }>

type OutcomeKey = keyof typeof outcomes

function Careers({ language }: { language: Language }) {
  const [result, setResult] = useState<OutcomeKey | null>(null)
  const outcome = result === null ? null : outcomes[result]
  const t = (value: Translation) => translate(value, language)

  function assess(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    if (values.get('position') === 'security') {
      setResult('security')
    } else {
      setResult(values.get('experience') === 'entry' ? 'subject' : 'cosmetics')
    }
  }

  return (
    <section className="public-section" id="careers">
      <div className="shell">
        <PublicHeading label={t(['Recruitment archive', '招聘档案'])} title={t(['A look at hiring in 1998.', '回顾 1998 年的招聘。'])} description={t(['Choose a role and an experience level to see where a 1998 applicant might have been assigned.', '选择岗位和经验级别，体验 1998 年的应聘者可能被分配到哪里。'])} />
        <div className="public-careers">
          <div className="public-careers-intro">
            <BriefcaseBusiness size={24} strokeWidth={1.5} aria-hidden="true" />
            <h3>{t(['Recruitment desk', '招聘窗口'])}</h3>
            <p>{t(['This recruitment simulation uses only the role and experience you choose.', '招聘模拟只使用你选择的岗位和经验级别。'])}</p>
          </div>
          <div className="public-careers-form">
            <form onSubmit={assess} onChange={() => setResult(null)}>
              <div className="public-careers-fields">
                <label htmlFor="public-career-position">{t(['Position', '申请岗位'])}
                  <select id="public-career-position" name="position" required defaultValue="">
                    <option value="" disabled>{t(['Select a position', '选择岗位'])}</option>
                    <option value="lab">{t(['Laboratory Technician', '实验室技术员'])}</option>
                    <option value="security">{t(['Security Specialist', '安保专员'])}</option>
                  </select>
                </label>
                <label htmlFor="public-career-experience">{t(['Experience', '相关经验'])}
                  <select id="public-career-experience" name="experience" required defaultValue="">
                    <option value="" disabled>{t(['Select an experience level', '选择经验级别'])}</option>
                    <option value="entry">{t(['Entry level', '入门级'])}</option>
                    <option value="some">{t(['1–3 years', '1–3 年'])}</option>
                    <option value="experienced">{t(['4 years or more', '4 年及以上'])}</option>
                  </select>
                </label>
              </div>
              <button className="public-main-button" type="submit">{t(['Submit mock application', '提交模拟申请'])}<ArrowRight size={17} aria-hidden="true" /></button>
            </form>
            <div className="public-careers-feedback" role="status" aria-atomic="true">
              {outcome ? (
                <div className="public-careers-outcome">
                  <CircleCheck size={21} aria-hidden="true" />
                  <div><span className="public-metadata">{outcome.code}</span><strong>{t(outcome.title)}</strong><p>{t(outcome.body)}</p></div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function PublicSections({ language }: { language: Language }) {
  return (
    <>
      <Heritage language={language} />
      <Pharmaceuticals language={language} />
      <GlobalResearch language={language} />
      <Newsroom language={language} />
      <Careers language={language} />
    </>
  )
}

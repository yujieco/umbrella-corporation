import { useState, type CSSProperties } from 'react'
import { Activity, ArrowDownRight, ArrowRight, ChevronRight, CircleAlert, FileLock2, Globe2, LogOut, Radio, Shield, Terminal } from 'lucide-react'
import { TerminalGraphic } from './TerminalGraphic'
import './classified.css'

type Language = 'en' | 'zh'

const copy = {
  en: {
    system: 'U.M.F.-013 MAINFRAME',
    classified: 'CLASSIFIED',
    alert: 'Containment breach',
    detected: 'Detected in Arklay & NEST',
    notice: 'Emergency session enabled. Level 4 archive access is active. Outside communications remain offline.',
    view: 'Browse restricted archives',
    disconnect: 'End session',
    clearance: 'Clearance',
    level: 'Level 04',
    timestamp: 'Event log',
    date: 'SEP 24, 1998',
    state: 'System status',
    lockdown: 'Lockdown',
    sensor: 'Internal sensor array',
    feed: 'Local feed',
    directive: 'Spencer directive',
    project: 'Project W / New Humanity',
    directiveBody: 'A sealed memorandum from the chairman links the company’s earliest research to a program of forced selection. The founding board kept the file outside the public record.',
    catalog: 'Restricted collection',
    lineage: 'Viral research lineage',
    lineageIntro: 'Select an entry to inspect its declassified summary in the research index.',
    document: 'Archive record',
    historyLabel: '1968–1998 / internal record',
    history: 'Covert operations log',
    historyIntro: 'The company’s internal account of the dates celebrated on the public portal.',
    specimens: 'B.O.W. catalog',
    specimenIntro: 'Indexed Bio-Organic Weapon dossiers last updated before the Raccoon City lockdown.',
    specimen: 'Specimen record',
    threat: 'Threat rating',
    status: 'Record status',
    locations: 'Underground facilities',
    locationsIntro: 'Select a site to inspect its last recorded status. Locations are shown schematically.',
    location: 'Facility record',
    divisions: 'Paramilitary divisions',
    divisionsIntro: 'Two separate commands operated behind the company’s civilian security office.',
  },
  zh: {
    system: 'U.M.F.-013 主机',
    classified: '机密',
    alert: '收容失效',
    detected: '阿克雷与 NEST 已确认异常',
    notice: '紧急会话已启用。四级权限可查阅内部档案。对外通信仍处于离线状态。',
    view: '查阅受限档案',
    disconnect: '结束会话',
    clearance: '访问权限',
    level: '四级',
    timestamp: '事件日期',
    date: '1998 年 9 月 24 日',
    state: '系统状态',
    lockdown: '封锁中',
    sensor: '内部传感器阵列',
    feed: '本地信号',
    directive: '斯宾塞指令',
    project: 'W 计划 / 新人类',
    directiveBody: '董事长的一份密封备忘录，将公司最早的研究与一项强制筛选计划联系起来。创始董事会将这份文件排除在公开档案之外。',
    catalog: '受限档案库',
    lineage: '病毒研究谱系',
    lineageIntro: '选择一项条目，查看研究索引中的获准公开摘要。',
    document: '档案记录',
    historyLabel: '1968–1998 / 内部记录',
    history: '秘密行动日志',
    historyIntro: '公开门户所纪念的那些日期，在公司内部另有一份记录。',
    specimens: 'B.O.W. 档案库',
    specimenIntro: '生化有机武器的索引档案，最后一次更新发生在浣熊市封锁前。',
    specimen: '样本档案',
    threat: '威胁等级',
    status: '档案状态',
    locations: '地下设施',
    locationsIntro: '选择一处设施查看最后一次状态记录。图中位置为示意。',
    location: '设施档案',
    divisions: '准军事部门',
    divisionsIntro: '公司民用安保办公室的背后，存在两套独立的指挥体系。',
  },
} as const

const strains = [
  {
    id: 'V-01',
    name: { en: 'Progenitor Virus', zh: '始祖病毒' },
    description: {
      en: 'The founding archive identifies Progenitor as the origin of Umbrella’s secret research program. Early records are sealed under the signatures of the founding board.',
      zh: '创始档案将始祖病毒列为安布雷拉秘密研究的起点。早期资料由创始董事署名封存。',
    },
  },
  {
    id: 'V-02',
    name: { en: 'T-Virus (Tyrant)', zh: 'T 病毒（暴君）' },
    description: {
      en: 'The Tyrant file tracks the transition from internal studies to the first generation of B.O.W. specimens. The surviving index contains repeated warnings about unstable results.',
      zh: '暴君档案记录了从内部研究到第一代 B.O.W. 样本的转变。留存索引多次提及结果不稳定。',
    },
  },
  {
    id: 'V-03',
    name: { en: 'G-Virus (Golgotha)', zh: 'G 病毒（各各他）' },
    description: {
      en: 'William Birkin’s independent project operated beneath Raccoon City. Access to the archived report was revoked as the dispute with the board escalated.',
      zh: '威廉·柏金的独立项目位于浣熊市地下。随着他与董事会的冲突加剧，报告的查阅权限被撤销。',
    },
  },
  {
    id: 'V-04',
    name: { en: 'NE-α Parasite', zh: 'NE-α 寄生体' },
    description: {
      en: 'The European branch filed this distinct program under the prototype ledger. The archive cross-references the entry with the Nemesis-T record.',
      zh: '欧洲分部将这一独立项目归入原型档案。索引将该条目与复仇女神 T 型记录交叉关联。',
    },
  },
] as const

const history = [
  {
    year: '1968',
    name: { en: 'The private charter', zh: '密封章程' },
    description: {
      en: 'Spencer, Marcus, and Ashford established the company and kept a parallel charter for research that would never appear in the corporate prospectus.',
      zh: '斯宾塞、马库斯与阿什福德成立公司，并另外制定了一份不会出现在企业招股说明书中的研究章程。',
    },
  },
  {
    year: '1978',
    name: { en: 'Arklay records sealed', zh: '阿克雷档案封存' },
    description: {
      en: 'Early Progenitor records were transferred to Arklay. The annual report described the expansion only as a private medical laboratory.',
      zh: '始祖项目的早期资料转移至阿克雷。公司年报仅将这次扩建描述为一座私人医学实验室。',
    },
  },
  {
    year: '1988',
    name: { en: 'The underground expansion', zh: '地下扩建计划' },
    description: {
      en: 'As the Tyrant program expanded, the board funded a second research complex beneath Raccoon City. The site later appeared in the internal index as NEST.',
      zh: '随着暴君项目扩大，董事会出资在浣熊市地下建设第二座研究基地。该设施后来以 NEST 之名录入内部索引。',
    },
  },
  {
    year: '1991',
    name: { en: 'Birkin’s G project', zh: '柏金的 G 项目' },
    description: {
      en: 'William Birkin’s program received its own entry and access restrictions. The operational reports became increasingly difficult for the board to obtain.',
      zh: '威廉·柏金的研究获得独立档案和权限限制。董事会越来越难以取得项目的内部报告。',
    },
  },
  {
    year: '1998',
    name: { en: 'The Raccoon City lockdown', zh: '浣熊市封锁' },
    description: {
      en: 'An emergency session opened as the Arklay and NEST incident logs began to converge. The public communications office continued to issue routine assurances.',
      zh: '当阿克雷与 NEST 的事件记录开始相互印证时，系统开启紧急会话。公关办公室仍照常发布安抚声明。',
    },
  },
] as const

const specimens = [
  {
    id: 'T-002',
    name: { en: 'T-002 Tyrant', zh: 'T-002 暴君' },
    risk: { en: 'Critical', zh: '极危' },
    state: { en: 'Contact lost', zh: '失去联系' },
    description: {
      en: 'The record contains the last sightings of the Arklay prototype. Its file remains open after the facility lost contact with the mainframe.',
      zh: '阿克雷原型的最后目击记录收录于此。设施与主机失去联系后，档案仍未结案。',
    },
    glyph: 'M44 16H56L61 27L57 34L71 42L75 64L65 70L61 57L59 78L64 92H53L50 80L47 92H36L41 78L39 57L35 70L25 64L29 42L43 34L39 27Z M29 42L50 50L71 42M41 78L50 67L59 78M50 50V67M44 16L50 28L56 16M43 34L50 40L57 34',
  },
  {
    id: 'MA-121',
    name: { en: 'Hunter α', zh: '猎杀者 α' },
    risk: { en: 'Severe', zh: '严重' },
    state: { en: 'Sealed', zh: '封存' },
    description: {
      en: 'The Arklay archive designates MA-121 as Hunter α. The incident officer signed off on the file before the last inventory could be reconciled.',
      zh: '阿克雷档案将 MA-121 命名为猎杀者 α。事件官在最后一批库存完成清点前签署了这份档案。',
    },
    glyph: 'M47 21L65 23L73 34L56 43L69 48L82 61L76 75L65 76L66 65L52 58L43 63L41 77L52 83L47 90L29 86L27 69L17 70L21 56L36 45L37 32Z M37 32L55 31L65 23M56 43L55 31L73 34M36 45L52 58L69 48M27 69L43 63M21 56L36 57L43 63M17 70L36 57',
  },
  {
    id: 'MA-39',
    name: { en: 'Cerberus', zh: '地狱犬' },
    risk: { en: 'Elevated', zh: '较高' },
    state: { en: 'Inventory pending', zh: '待清点' },
    description: {
      en: 'The kennels appear in the Arklay inventory under MA-39. Multiple intake records survived, but the final inventory is unsigned.',
      zh: '阿克雷的犬舍以 MA-39 为代号登记在册。多份接收记录得以保存，但最终清单未署名。',
    },
    glyph: 'M16 43L29 50L39 45L61 45L70 38L77 22L81 36L88 40L89 49L74 53L67 63L70 78L81 83L78 88L65 86L59 70L52 64L43 67L38 83H25L27 76L31 62L24 57Z M39 45L43 58L61 55L67 63M31 62L43 58L43 67M61 45V55L70 38M74 53L69 45L81 36',
  },
  {
    id: 'T-HOST',
    name: { en: 'Licker', zh: '舔食者' },
    risk: { en: 'Severe', zh: '严重' },
    state: { en: 'Incident record', zh: '事件记录' },
    description: {
      en: 'Investigators added a new entry after similar reports arrived from separate parts of the city. The street-level accounts are incomplete.',
      zh: '城市不同区域传来相似报告后，调查人员增设了此条目。地面报告尚不完整。',
    },
    glyph: 'M22 51L32 36L48 30L62 32L68 24L80 26L89 37L82 47L69 49L62 45L57 56L71 65L80 79L72 85L65 73L51 68L43 62L31 69L21 82L14 73L22 60L15 54Z M32 36L37 48L57 56M37 48L48 30L62 45M62 32L69 49M68 24L72 37L89 37M22 60L37 48L43 62',
  },
  {
    id: 'NE-T',
    name: { en: 'Nemesis-T Type', zh: '复仇女神 T 型' },
    risk: { en: 'Critical', zh: '极危' },
    state: { en: 'Redacted', zh: '内容已删节' },
    description: {
      en: 'The European prototype dossier was removed from the central register. A quarantined cover sheet is the only record available to this terminal.',
      zh: '欧洲原型档案已自中央名册移除。此终端现仅可查看处于隔离状态的档案封面。',
    },
    glyph: 'M42 13L61 17L67 31L62 38L77 46L82 70L74 77L68 66L66 86L56 94H43L36 84L34 67L25 78L18 66L24 49L35 38L34 25Z M42 13L41 29L51 36L61 17M34 25L41 29L35 38M35 38L45 48L62 38M24 49L45 48L51 58L77 46M34 67L44 66L51 58L60 68L68 66M36 84L44 66L56 79L60 68L66 86',
  },
] as const

const sites = [
  {
    id: 'US-01',
    x: 26, y: 41, offset: 18,
    name: { en: 'NEST Underground Facility', zh: 'NEST 地下设施' },
    location: { en: 'Raccoon City, United States', zh: '美国 · 浣熊市' },
    state: { en: 'Lockdown', zh: '封锁中' },
    description: {
      en: 'Raccoon City’s underground complex. Surface communications have been suspended since the incident alarm.',
      zh: '位于浣熊市地下的研究综合体。事件警报触发后，地面通信暂停。',
    },
  },
  {
    id: 'US-02',
    x: 30, y: 33, offset: 18,
    name: { en: 'Arklay Research Facility', zh: '阿克雷研究设施' },
    location: { en: 'Arklay Mountains, United States', zh: '美国 · 阿克雷山区' },
    state: { en: 'No signal', zh: '信号中断' },
    description: {
      en: 'The original mountain research site. Its internal systems stopped responding before this session opened.',
      zh: '早期的山区研究基地。内部系统在本次会话开启前已停止响应。',
    },
  },
  {
    id: 'AQ-01',
    x: 65, y: 85, offset: 17,
    name: { en: 'Antarctic Transport Terminal', zh: '南极运输终端' },
    location: { en: 'Antarctic region', zh: '南极地区' },
    state: { en: 'Restricted', zh: '受限' },
    description: {
      en: 'An isolated transfer point listed under the Ashford branch. Its activity log is closed to routine inspection.',
      zh: '隶属阿什福德分部的一处偏远中转设施，活动日志不对常规审查开放。',
    },
  },
  {
    id: 'SI-01',
    x: 77, y: 40, offset: -53,
    name: { en: 'Sheena Island', zh: '希娜岛' },
    location: { en: 'Location withheld', zh: '坐标保密' },
    state: { en: 'Restricted', zh: '受限' },
    description: {
      en: 'An offshore site omitted from the public company directory. The map marker is an archive index, and the geographic coordinates are redacted.',
      zh: '未列入公司公开名录的离岸基地。图中标记仅作索引用，地理坐标已删节。',
    },
  },
] as const

const divisions = [
  {
    id: 'U.S.S.',
    name: { en: 'Umbrella Security Service', zh: '安布雷拉安全部队' },
    description: {
      en: 'A covert command that answered directly to executives. Alpha Team appears in the final Raccoon incident log, with most of its file redacted.',
      zh: '直接向公司高层报告的秘密指挥部门。阿尔法小队出现在浣熊市最后一份事件日志中，其档案大部分已删节。',
    },
    icon: Shield,
  },
  {
    id: 'U.B.C.S.',
    name: { en: 'Umbrella Biohazard Countermeasure Service', zh: '安布雷拉生化危机应对部队' },
    description: {
      en: 'A contracted unit publicly assigned to emergency rescue. Internal memoranda show the company kept separate field observation records and withheld the true scope of the incident from recruits.',
      zh: '对外负责紧急救援的合同部队。内部备忘录显示，公司另存了一份现场观察记录，同时向新兵隐瞒了事件的真实规模。',
    },
    icon: Radio,
  },
] as const

const mapShapes = [
  'M18 67l26-18 43 1 20-11 45 8 22 8 27 1 34 13-4 16-28 2-15 10-29 4-7 15-18 12-7 19-13-8-12-18-23-6-12-20-23-2z',
  'M155 138l26-1 31 19 20 5 15 16-5 20-13 11-6 18-16 21-13-4-3-18-10-9-4-25-12-13-9-25z',
  'M211 42l20-14 32 3 16 9-16 28-22-4-18-10z',
  'M286 101l11-20 13 1 17-20 21-6 3-19 23 7 15 14 31-10 19 5 12-14 32 5 18 11 13 5 35 3 36 16 15 15-23 10-34-6-8 16-10 2-11 20-13 6-1 20-16 6-17-21-15-2-17-19-16 1-3 13-11 10-13-7-13-22-16-9-16 3-24-5z',
  'M309 109l24 3 26 11 12 18 22 13-10 20-11 10-13 25-12 2-15-16 2-18-11-18-14-6-13-18v-15z',
  'M492 188l18-12 13 4 15-13 18 7 11 19 14 4-4 18-19 3-22-10-16 4-25-7z',
  'M42 248l50-10 53 1 43 10 63-6 38 8 65-15 40 5 33 8 41-10 42 6 31-5 38 9-27 15-58-3-57 8-53-6-60 5-56-7-68 7-51-8-46 5z',
]

function SiteSchematic({ language, selected, onSelect }: { language: Language; selected: number; onSelect: (index: number) => void }) {
  return (
    <div className="classified-site-map">
      <svg viewBox="0 0 600 272" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <pattern id="classified-map-hatch" width="6" height="6" patternTransform="rotate(36)" patternUnits="userSpaceOnUse">
            <rect width="6" height="6" fill="var(--surface, #11161d)" />
            <path d="M 0 0 v6" stroke="currentColor" strokeOpacity=".38" />
          </pattern>
        </defs>
        <g stroke="currentColor" strokeOpacity=".20" strokeWidth=".75">
          <path d="M0 34H600M0 68H600M0 102H600M0 136H600M0 170H600M0 204H600M0 238H600M75 0V272M150 0V272M225 0V272M300 0V272M375 0V272M450 0V272M525 0V272" />
        </g>
        <g fill="url(#classified-map-hatch)" stroke="currentColor" strokeOpacity=".8" strokeWidth=".85">
          {mapShapes.map((shape) => <path key={shape} d={shape} />)}
        </g>
      </svg>
      {sites.map((site, index) => (
        <button
          key={site.id}
          type="button"
          style={{ left: `${site.x}%`, top: `${site.y}%`, '--label-offset': `${site.offset}px` } as CSSProperties}
          className="classified-map-pin"
          aria-label={site.name[language]}
          aria-pressed={selected === index}
          onClick={() => onSelect(index)}
        >
          <span className="classified-map-dot" />
          <span className="classified-map-label">{site.id}</span>
        </button>
      ))}
    </div>
  )
}

function SectionHeading({ id, marker, title, description }: { id: string; marker?: string; title: string; description: string }) {
  return (
    <div className="classified-heading">
      <div>
        {marker ? <p className="classified-kicker"><span />{marker}</p> : null}
        <h2 id={id}>{title}</h2>
      </div>
      <p className="classified-section-description">{description}</p>
    </div>
  )
}

function SpecimenGlyph({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 100 104" className="classified-specimen-glyph" aria-hidden="true">
      <path d="M11 22V11H22M78 11H89V22M89 83V94H78M22 94H11V83M50 6V99M8 52H92" className="classified-glyph-grid" />
      <circle cx="50" cy="52" r="37" className="classified-glyph-grid" strokeDasharray="2 4" />
      <path d={path} className="classified-glyph-outline" />
    </svg>
  )
}

function StrainArchive({ language }: { language: Language }) {
  const [selected, select] = useState(0)
  const t = copy[language]
  const item = strains[selected]

  return (
    <section className="classified-section shell" id="strains" aria-labelledby="strains-title">
      <SectionHeading id="strains-title" marker={t.catalog} title={t.lineage} description={t.lineageIntro} />
      <div className="classified-strain-chain" role="group" aria-label={t.lineage}>
        {strains.map((strain, index) => (
          <button key={strain.id} type="button" className="classified-strain-control" aria-pressed={selected === index} onClick={() => select(index)}>
            <span className="classified-strain-code"><span />{strain.id}</span>
            <strong>{strain.name[language]}</strong>
            {index < strains.length - 1 ? <ChevronRight className="classified-chain-arrow" size={18} aria-hidden="true" /> : null}
          </button>
        ))}
      </div>
      <div className="classified-record classified-strain-record" aria-live="polite">
        <div className="classified-record-label"><FileLock2 size={15} aria-hidden="true" /><span>{t.document} / {item.id}</span></div>
        <div key={item.id} className="classified-record-copy">
          <h3>{item.name[language]}</h3>
          <p>{item.description[language]}</p>
        </div>
      </div>
    </section>
  )
}

function HistoryArchive({ language }: { language: Language }) {
  const [selected, select] = useState(0)
  const t = copy[language]
  const item = history[selected]

  return (
    <section className="classified-section classified-history shell" id="classified-history" aria-labelledby="classified-history-title">
      <SectionHeading id="classified-history-title" marker={t.historyLabel} title={t.history} description={t.historyIntro} />
      <div className="classified-years" role="group" aria-label={t.history}>
        {history.map((entry, index) => (
          <button
            key={entry.year}
            type="button"
            aria-pressed={selected === index}
            onClick={() => select(index)}
          >
            <span className="classified-year-dot" />{entry.year}
          </button>
        ))}
      </div>
      <div className="classified-history-record" aria-live="polite">
        <span aria-hidden="true">{item.year}</span>
        <div className="classified-record-copy" key={item.year}>
          <h3>{item.name[language]}</h3>
          <p>{item.description[language]}</p>
        </div>
      </div>
    </section>
  )
}

function SpecimenArchive({ language }: { language: Language }) {
  const [selected, select] = useState(0)
  const t = copy[language]
  const item = specimens[selected]

  return (
    <section className="classified-section shell" id="dossiers" aria-labelledby="dossiers-title">
      <SectionHeading id="dossiers-title" title={t.specimens} description={t.specimenIntro} />
      <div className="classified-specimens" role="group" aria-label={t.specimens}>
        {specimens.map((specimen, index) => (
          <button
            key={specimen.id}
            type="button"
            className="classified-specimen"
            aria-pressed={selected === index}
            onClick={() => select(index)}
          >
            <span className="classified-specimen-id">{specimen.id}<ArrowDownRight size={13} aria-hidden="true" /></span>
            <SpecimenGlyph path={specimen.glyph} />
            <strong>{specimen.name[language]}</strong>
          </button>
        ))}
      </div>
      <div className="classified-record classified-specimen-record" aria-live="polite">
        <div className="classified-record-label"><FileLock2 size={15} aria-hidden="true" /><span>{t.specimen} / {item.id}</span></div>
        <div className="classified-record-copy" key={item.id}>
          <h3>{item.name[language]}</h3>
          <p>{item.description[language]}</p>
        </div>
        <dl className="classified-specimen-status">
          <div><dt>{t.threat}</dt><dd>{item.risk[language]}</dd></div>
          <div><dt>{t.status}</dt><dd>{item.state[language]}</dd></div>
        </dl>
      </div>
    </section>
  )
}

function FacilityArchive({ language }: { language: Language }) {
  const [selected, select] = useState(0)
  const t = copy[language]
  const item = sites[selected]

  return (
    <section className="classified-section shell" id="sites" aria-labelledby="sites-title">
      <SectionHeading id="sites-title" title={t.locations} description={t.locationsIntro} />
      <div className="classified-facilities">
        <SiteSchematic language={language} selected={selected} onSelect={select} />
        <div className="classified-site-list" role="group" aria-label={t.locations}>
          {sites.map((site, index) => (
            <button key={site.id} type="button" aria-pressed={index === selected} onClick={() => select(index)}>
              <span>{site.id}</span><strong>{site.name[language]}</strong><ChevronRight size={15} aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
      <div className="classified-record classified-facility-record" aria-live="polite">
        <div className="classified-record-label"><Globe2 size={15} aria-hidden="true" /><span>{t.location} / {item.id}</span></div>
        <div className="classified-record-copy" key={item.id}>
          <h3>{item.location[language]}</h3>
          <p>{item.description[language]}</p>
        </div>
        <div className="classified-site-state"><span />{item.state[language]}</div>
      </div>
    </section>
  )
}

function SecurityArchive({ language }: { language: Language }) {
  const t = copy[language]

  return (
    <section className="classified-section classified-security shell" id="security" aria-labelledby="security-title">
      <SectionHeading id="security-title" title={t.divisions} description={t.divisionsIntro} />
      <div className="classified-divisions">
        {divisions.map((division) => (
          <article className="classified-division" key={division.id}>
            <division.icon size={25} strokeWidth={1.5} aria-hidden="true" />
            <h3>{division.id}</h3>
            <p className="classified-division-name">{division.name[language]}</p>
            <p>{division.description[language]}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export function Classified({ language, onExit }: { language: Language; onExit: () => void }) {
  const t = copy[language]

  return (
    <div className="classified">
      <section className="classified-hero" id="classified-top" aria-labelledby="classified-title">
        <div className="shell">
          <div className="classified-alertbar">
            <div><Terminal size={16} aria-hidden="true" />{t.system}</div>
            <div><CircleAlert size={15} aria-hidden="true" />{t.classified}</div>
          </div>
          <div className="classified-hero-grid">
            <div className="classified-hero-copy">
              <p className="classified-hero-location"><span />{t.detected}</p>
              <h1 id="classified-title">{t.alert}</h1>
              <p className="classified-hero-notice">{t.notice}</p>
              <div className="classified-hero-actions">
                <a className="classified-primary-action" href="#strains">{t.view}<ArrowRight size={17} aria-hidden="true" /></a>
                <button className="classified-exit-action" type="button" onClick={onExit}><LogOut size={15} aria-hidden="true" />{t.disconnect}</button>
              </div>
            </div>
            <div className="classified-terminal">
              <div className="classified-terminal-bar">
                <span><Activity size={14} aria-hidden="true" />{t.sensor}</span>
                <span className="classified-live"><i />{t.feed}</span>
              </div>
              <TerminalGraphic language={language} />
            </div>
          </div>
          <dl className="classified-metadata">
            <div><dt>{t.clearance}</dt><dd>{t.level}</dd></div>
            <div><dt>{t.timestamp}</dt><dd>{t.date}</dd></div>
            <div><dt>{t.state}</dt><dd className="classified-lockdown"><span />{t.lockdown}</dd></div>
          </dl>
        </div>
      </section>
      <div className="classified-archive">
        <section className="classified-directive shell" aria-labelledby="directive-title">
          <div>
            <div className="classified-record-label"><FileLock2 size={15} aria-hidden="true" />{t.directive}</div>
            <h2 id="directive-title">{t.project}</h2>
            <p>{t.directiveBody}</p>
          </div>
        </section>
        <StrainArchive language={language} />
        <HistoryArchive language={language} />
        <SpecimenArchive language={language} />
        <FacilityArchive language={language} />
        <SecurityArchive language={language} />
      </div>
    </div>
  )
}

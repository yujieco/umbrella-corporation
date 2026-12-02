import { ArrowLeft, ArrowRight, ChevronDown, Search } from 'lucide-react'
import { useRef, useState } from 'react'
import './disclosures.css'

type Language = 'en' | 'zh'
type LocalText = readonly [english: string, chinese: string]
type Category = 'supply' | 'safety' | 'report' | 'policy'

type Disclosure = {
  id: string
  reference: string
  date: string
  category: Category
  title: LocalText
  summary: LocalText
  region: LocalText
  department: LocalText
  sections: ReadonlyArray<{ title: LocalText; text: LocalText }>
}

const categories: Record<Category, LocalText> = {
  supply: ['Supply update', '供应更新'],
  safety: ['Safety notice', '安全通告'],
  report: ['Report', '报告'],
  policy: ['Quality policy', '质量政策'],
}

const disclosures: readonly Disclosure[] = [
  {
    id: 'hospital-infusion-supply-update',
    reference: 'UMB-SU-2026-1202',
    date: '2026-12-02',
    category: 'supply',
    title: ['North America hospital infusion supply update', '北美医院输注用药供应更新'],
    summary: ['One batch is on hold while its documentation is reviewed. Released stock already allocated to hospitals is covering scheduled deliveries.', '一批产品正等待文件审核，暂缓放行。医院已排定的交付由事先分配的已放行库存保障。'],
    region: ['North America', '北美'],
    department: ['Regional Supply Operations', '区域供应运营部'],
    sections: [
      {
        title: ['Supply status', '供应状态'],
        text: ['Hospitals can continue to use their existing ordering channels. Scheduled deliveries are being fulfilled from previously released stock that was already allocated to them.', '医院可继续使用现有订购渠道。计划内的交付正由此前已放行且已分配给医院的库存承担。'],
      },
      {
        title: ['Batch review', '批次审核'],
        text: ['The batch was held because its documentation review is incomplete. The review has identified no product quality issue, and the batch has not entered distribution.', '该批次因文件审核尚未完成而暂缓放行。审核目前未发现产品质量问题，该批次尚未进入分销环节。'],
      },
      {
        title: ['Next update', '后续更新'],
        text: ['Regional Supply Operations reviews inventory and confirmed hospital orders daily. We will update this notice if any scheduled delivery is affected.', '区域供应运营部每日复核库存和已确认的医院订单。如有计划内交付受到影响，我们会更新本通告。'],
      },
    ],
  },
  {
    id: 'outer-carton-identification',
    reference: 'UMB-SN-2026-1124',
    date: '2026-11-24',
    category: 'safety',
    title: ['Outer-carton identification notice for hospital shipments', '医院配送外箱识别通告'],
    summary: ['Some replacement shipping cartons use a revised label layout. The revised labels identify the same shipment and batch records.', '部分替换运输外箱采用新版标签排版，标签仍对应同一运输与批次记录。'],
    region: ['Europe', '欧洲'],
    department: ['Product Safety', '产品安全部'],
    sections: [
      {
        title: ['What changed', '变更内容'],
        text: ['The shipment reference and lot field appear in a different position on the outer carton. Pack identifiers recorded in the delivery documents remain the same.', '外箱上的运输单号和批号位置有所调整。交付单据所记录的包装标识保持一致。'],
      },
      {
        title: ['Reporting a discrepancy', '报告差异'],
        text: ['If the carton and delivery paperwork differ, record the delivery reference and contact the organization’s usual supply support channel for reconciliation.', '如外箱与交付单据不一致，请记录交付单号，并通过机构常用的供应支持渠道进行核对。'],
      },
    ],
  },
  {
    id: 'quality-oversight-policy',
    reference: 'UMB-QP-2026-1109',
    date: '2026-11-09',
    category: 'policy',
    title: ['Independent quality review and batch release policy', '独立质量审核与批次放行政策'],
    summary: ['Our quality team authorizes each release and records the reason for any hold.', '每个批次均由质量团队批准放行，暂缓放行时须记录原因。'],
    region: ['Global', '全球'],
    department: ['Global Quality', '全球质量部'],
    sections: [
      {
        title: ['Separation of responsibilities', '职责分工'],
        text: ['Site operations prepares the manufacturing record. A separate quality team reviews the record and authorizes release. Supply planning can allocate released stock while a separate batch remains on hold.', '现场运营团队编制生产记录，独立质量团队负责审核并批准放行。其他批次暂缓放行期间，供应计划团队仍可分配已放行库存。'],
      },
      {
        title: ['Record of decisions', '决策记录'],
        text: ['Each decision records the reviewer, its effective date, and the document version used. Later corrections are logged as new revisions so the original decision remains traceable.', '每项决定均记录审核人、生效日期和所用的文件版本。后续更正按新修订版记录，原决定可追溯。'],
      },
    ],
  },
  {
    id: 'distribution-continuity',
    reference: 'UMB-SU-2026-1027',
    date: '2026-10-27',
    category: 'supply',
    title: ['Hospital distribution continuity during the year-end carrier change', '年末承运商调整期间的医院配送安排'],
    summary: ['Hospital partners can continue to order through their usual channels. Existing orders retain their confirmed delivery windows.', '医院合作伙伴可继续使用常用渠道订购，现有订单的确认交付时段继续有效。'],
    region: ['Asia-Pacific', '亚太地区'],
    department: ['Distribution and Logistics', '分销与物流部'],
    sections: [
      {
        title: ['Delivery arrangements', '交付安排'],
        text: ['The carrier change is being introduced depot by depot. Order confirmations identify the responsible logistics team for each shipment throughout the transition.', '承运商更换按配送中心分阶段实施。在过渡期间，订单确认单会注明每票货物对应的物流负责团队。'],
      },
      {
        title: ['Institutional support', '机构支持'],
        text: ['Hospitals can use their published account contact to check a scheduled delivery or correct its receiving hours.', '医院可通过已公布的账户联系人查询计划交付，或更正接收时段。'],
      },
    ],
  },
  {
    id: 'annual-report-2025',
    reference: 'UMB-AR-2025',
    date: '2026-04-16',
    category: 'report',
    title: ['2025 annual operations report', '2025 年度运营报告'],
    summary: ['An account of the year’s clinical development, manufacturing, quality oversight, and institutional supply work.', '回顾年度临床开发、制造、质量监督与机构供应工作。'],
    region: ['Global', '全球'],
    department: ['Corporate Affairs', '企业事务部'],
    sections: [
      {
        title: ['Clinical and manufacturing operations', '临床与制造运营'],
        text: ['The clinical development and manufacturing teams adopted a common review schedule for transfers from development to site operations. Both teams use the same handover record during the transition.', '临床开发与制造团队为从开发阶段向生产现场移交建立了统一的审查日程。双方在交接过程中使用同一份移交记录。'],
      },
      {
        title: ['Institutional supply', '机构供应'],
        text: ['Regional teams moved delivery exception reviews to a single operating schedule. Hospitals retained their existing account contacts and order routes.', '区域团队将交付异常的复核统一到同一运营日程。医院仍沿用现有的账户联系人和订购渠道。'],
      },
    ],
  },
] as const

const copy = {
  en: {
    heading: 'Notices and disclosures',
    description: 'Find current supply updates, product safety notices, quality policies, and corporate reports.',
    search: 'Search disclosures',
    searchHint: 'Search by keyword or reference',
    filter: 'Document type',
    all: 'All documents',
    latest: 'Latest disclosures',
    allLink: 'View all disclosures',
    region: 'Applies to',
    department: 'Responsible department',
    published: 'Published',
    reference: 'Reference',
    back: 'All disclosures',
    empty: 'No matching disclosures',
    emptyDescription: 'Try a broader search or clear your filters.',
    clear: 'Clear filters',
    unavailable: 'Disclosure unavailable',
    unavailableDescription: 'Return to the document list to find a notice or report.',
    resultOne: '1 document',
    resultMany: (count: number) => `${count} documents`,
  },
  zh: {
    heading: '公告与披露',
    description: '查询最新的供应更新、产品安全通告、质量政策和企业报告。',
    search: '搜索披露文件',
    searchHint: '输入关键词或文件编号',
    filter: '文件类型',
    all: '所有文件',
    latest: '最新披露',
    allLink: '查看所有公告与披露',
    region: '适用地区',
    department: '责任部门',
    published: '发布日期',
    reference: '文件编号',
    back: '所有公告与披露',
    empty: '没有匹配的披露文件',
    emptyDescription: '试试更宽泛的关键词，或清除筛选条件。',
    clear: '清除筛选',
    unavailable: '无法查看此文件',
    unavailableDescription: '请返回文件列表查找通告或报告。',
    resultOne: '共 1 份文件',
    resultMany: (count: number) => `共 ${count} 份文件`,
  },
}

const dateFormatters = {
  en: new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeZone: 'UTC' }),
  zh: new Intl.DateTimeFormat('zh-CN', { dateStyle: 'medium', timeZone: 'UTC' }),
}

function local(value: LocalText, language: Language) {
  return value[language === 'zh' ? 1 : 0]
}

function formatDate(value: string, language: Language) {
  return dateFormatters[language].format(new Date(`${value}T00:00:00Z`))
}

function documentPath(options: { id?: string; query?: string; category?: string } = {}) {
  const params = new URLSearchParams()
  if (options.id) params.set('document', options.id)
  if (options.query?.trim()) params.set('q', options.query.trim())
  if (options.category) params.set('type', options.category)
  const query = params.toString()
  return query ? `/disclosures?${query}` : '/disclosures'
}

function normalize(value: string) {
  return value.normalize('NFKC').toLowerCase()
}

function searchableText(document: Disclosure, language: Language) {
  return normalize([
    document.reference, document.date, formatDate(document.date, language),
    ...categories[document.category], ...document.title, ...document.summary,
    ...document.region, ...document.department,
    ...document.sections.flatMap((section) => [...section.title, ...section.text]),
  ].join(' '))
}

function DisclosureRows({
  rows, language, query, category, compact = false,
}: {
  rows: readonly Disclosure[]
  language: Language
  query?: string
  category?: string
  compact?: boolean
}) {
  return (
    <ul className={`disclosure-rows${compact ? ' disclosure-rows--compact' : ''}`}>
      {rows.map((document) => (
        <li key={document.id}>
          <a className="disclosure-row" href={documentPath({ id: document.id, query, category })}>
            <time className="disclosure-row-date" dateTime={document.date}>{formatDate(document.date, language)}</time>
            <span className="disclosure-row-category">{local(categories[document.category], language)}</span>
            <span className="disclosure-row-title">
              <span>{local(document.title, language)}</span>
              {compact ? null : (
                <span className="disclosure-row-meta">
                  {local(document.region, language)} · {local(document.department, language)}
                </span>
              )}
            </span>
            <ArrowRight className="disclosure-row-arrow" size={18} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  )
}

function DisclosureDetail({
  document, language, backPath,
}: {
  document: Disclosure | undefined
  language: Language
  backPath: string
}) {
  const labels = copy[language]
  return (
    <article className="disclosure-page disclosure-detail">
      <div className="shell">
        <a className="disclosure-back" href={backPath}>
          <ArrowLeft size={15} aria-hidden="true" /> {labels.back}
        </a>
        {document ? (
          <>
            <header className="disclosure-page-heading disclosure-detail-heading">
              <p className="disclosure-document-type">{local(categories[document.category], language)}</p>
              <h1>{local(document.title, language)}</h1>
              <p>{local(document.summary, language)}</p>
            </header>
            <div className="disclosure-document-layout">
              <div className="disclosure-document-body">
                {document.sections.map((section) => (
                  <section key={section.title[0]}>
                    <h2>{local(section.title, language)}</h2>
                    <p>{local(section.text, language)}</p>
                  </section>
                ))}
              </div>
              <dl className="disclosure-document-meta">
                <div>
                  <dt>{labels.published}</dt>
                  <dd><time dateTime={document.date}>{formatDate(document.date, language)}</time></dd>
                </div>
                <div>
                  <dt>{labels.region}</dt>
                  <dd>{local(document.region, language)}</dd>
                </div>
                <div>
                  <dt>{labels.department}</dt>
                  <dd>{local(document.department, language)}</dd>
                </div>
                <div>
                  <dt>{labels.reference}</dt>
                  <dd className="disclosure-reference">{document.reference}</dd>
                </div>
              </dl>
            </div>
          </>
        ) : (
          <header className="disclosure-page-heading">
            <h1>{labels.unavailable}</h1>
            <p>{labels.unavailableDescription}</p>
          </header>
        )}
      </div>
    </article>
  )
}

function DisclosureIndex({ language, initialParams }: { language: Language; initialParams: URLSearchParams }) {
  const labels = copy[language]
  const searchInput = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState(() => initialParams.get('q') ?? '')
  const [category, setCategory] = useState(() => {
    const type = initialParams.get('type')
    return type && Object.hasOwn(categories, type) ? type : ''
  })
  const terms = normalize(query).trim().split(/\s+/u).filter(Boolean)
  const results = disclosures.filter((document) => {
    if (category && category !== document.category) return false
    if (!terms.length) return true
    const text = searchableText(document, language)
    return terms.every((term) => text.includes(term))
  })

  function changeFilters(nextQuery: string, nextCategory: string) {
    setQuery(nextQuery)
    setCategory(nextCategory)
    const path = documentPath({ query: nextQuery, category: nextCategory })
    window.history.replaceState(window.history.state, '', path)
  }

  function clearFilters() {
    changeFilters('', '')
    searchInput.current?.focus()
  }

  return (
    <section className="disclosure-page" aria-labelledby="disclosure-heading">
      <div className="shell">
        <header className="disclosure-page-heading">
          <h1 id="disclosure-heading">{labels.heading}</h1>
          <p>{labels.description}</p>
        </header>
        <div className="disclosure-filters" role="group" aria-label={labels.search}>
          <label className="disclosure-field">
            <span>{labels.search}</span>
            <span className="disclosure-search-input">
              <Search size={18} aria-hidden="true" />
              <input
                ref={searchInput}
                type="search"
                value={query}
                placeholder={labels.searchHint}
                onChange={(event) => changeFilters(event.target.value, category)}
              />
            </span>
          </label>
          <label className="disclosure-field">
            <span>{labels.filter}</span>
            <span className="disclosure-select">
              <select value={category} onChange={(event) => changeFilters(query, event.target.value)}>
                <option value="">{labels.all}</option>
                {Object.entries(categories).map(([value, title]) => (
                  <option key={value} value={value}>{local(title, language)}</option>
                ))}
              </select>
              <ChevronDown size={16} aria-hidden="true" />
            </span>
          </label>
        </div>
        <div className="disclosure-results-controls">
          <p role="status">{results.length === 1 ? labels.resultOne : labels.resultMany(results.length)}</p>
          {query.trim() || category ? (
            <button type="button" onClick={clearFilters}>{labels.clear}</button>
          ) : null}
        </div>
        {results.length ? <DisclosureRows rows={results} language={language} query={query} category={category} /> : (
          <div className="disclosure-empty">
            <h2>{labels.empty}</h2>
            <p>{labels.emptyDescription}</p>
          </div>
        )}
      </div>
    </section>
  )
}

export function Disclosures({ language }: { language: Language }) {
  const params = new URLSearchParams(window.location.search)
  const documentId = params.get('document')
  return documentId ? (
    <DisclosureDetail
      document={disclosures.find((document) => document.id === documentId)}
      language={language}
      backPath={documentPath({ query: params.get('q') ?? '', category: params.get('type') ?? '' })}
    />
  ) : <DisclosureIndex initialParams={params} language={language} />
}

export function LatestDisclosures({ language }: { language: Language }) {
  const labels = copy[language]
  return (
    <section className="disclosure-home" aria-labelledby="latest-disclosures-heading">
      <div className="shell">
        <div className="disclosure-home-heading">
          <h2 id="latest-disclosures-heading">{labels.latest}</h2>
          <a href="/disclosures">{labels.allLink} <ArrowRight size={16} aria-hidden="true" /></a>
        </div>
        <DisclosureRows rows={disclosures.slice(0, 3)} language={language} compact />
      </div>
    </section>
  )
}

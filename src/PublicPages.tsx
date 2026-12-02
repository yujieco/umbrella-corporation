import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent, ReactNode } from 'react'

export type Language = 'en' | 'zh'
export type Translation = readonly [english: string, chinese: string]

export function localize(value: Translation, language: Language) {
  return value[language === 'zh' ? 1 : 0]
}

export const carePath = [
  {
    href: '/research',
    title: ['Clinical development', '临床开发'],
    description: ['Build the clinical evidence and decide what a medicine needs to do for the people who depend on it.', '建立临床证据，明确药品需要解决的实际治疗问题。'],
  },
  {
    href: '/business#manufacturing',
    title: ['Manufacturing & release', '生产与质量放行'],
    description: ['Produce each batch and complete its independent quality review before it enters available stock.', '完成批次生产和独立质量审核，审核通过后才计入可用库存。'],
  },
  {
    href: '/business#distribution',
    title: ['Hospital delivery', '医疗机构交付'],
    description: ['Allocate released stock and keep hospitals informed when their supply schedules change.', '分配已放行库存。供应计划一旦变化，及时通知医疗机构。'],
  },
] as const

const researchPrograms = [
  {
    title: ['Hospital medicines', '医院用药'],
    description: ['Development programs for medicines administered in hospital settings, with input from clinical teams on preparation and use.', '与临床团队合作，围绕院内配制和使用需求开展药品研发。'],
    stage: ['Clinical development', '临床开发'],
  },
  {
    title: ['Long-term care', '慢病治疗'],
    description: ['Research focused on formulations that fit into repeat treatment and routine pharmacy workflows.', '研究适合长期使用、便于药房日常管理的药物剂型。'],
    stage: ['Formulation research', '制剂研究'],
  },
  {
    title: ['Formulation transfer', '制剂工艺转移'],
    description: ['Development work connecting research formulations to facilities capable of doing routine production.', '衔接研发阶段的制剂与具备常规生产能力的工厂。'],
    stage: ['Production readiness', '生产准备'],
  },
] as const

const issueTypes = [
  { id: 'packaging', label: ['Packaging or labeling', '包装或标签'] },
  { id: 'appearance', label: ['Product appearance', '产品外观'] },
  { id: 'delivery', label: ['Delivery or storage', '交付或储存'] },
  { id: 'other', label: ['Other product concern', '其他产品问题'] },
] as const

const enquiryTopics = [
  { id: 'scheduling', label: ['Delivery or supply scheduling', '交付或供应安排'] },
  { id: 'ordering', label: ['Institutional ordering', '医疗机构订购'] },
  { id: 'documents', label: ['Product and quality documents', '产品及质量文件'] },
  { id: 'other', label: ['Other institutional enquiry', '其他医疗机构咨询'] },
] as const

function PageIntro({ language, section, title, description, children }: {
  language: Language
  section: Translation
  title: Translation
  description: Translation
  children?: ReactNode
}) {
  const t = (copy: Translation) => localize(copy, language)

  return (
    <section className="shell inner-page-head">
      <nav className="inner-breadcrumb" aria-label={t(['Breadcrumb', '面包屑导航'])}>
        <a href="/">{t(['Home', '首页'])}</a><span aria-hidden="true">/</span><span>{t(section)}</span>
      </nav>
      <div className="inner-lead">
        <h1>{t(title)}</h1>
        <p>{t(description)}</p>
      </div>
      {children}
    </section>
  )
}

function Business({ language }: { language: Language }) {
  const t = (copy: Translation) => localize(copy, language)

  return (
    <>
      <PageIntro
        language={language}
        section={['Business', '业务']}
        title={['From development to delivery.', '从研发到交付。']}
        description={['Umbrella develops, manufactures and supplies essential products for health systems. We bring those responsibilities together because hospitals need continuity across all of them.', '保护伞公司承担医疗机构关键药品的研发、生产和供应，把每一个环节衔接起来，保障医院持续用药。']}
      />
      <section className="editorial-section shell" aria-labelledby="clinical-development">
        <div className="editorial-aside">{t(['Clinical development', '临床开发'])}</div>
        <div className="editorial-body">
          <h2 id="clinical-development">{t(['Start with clinical need.', '从临床实际需求出发。'])}</h2>
          <p>{t(['Clinical colleagues define the setting in which each medicine is expected to be used. Development teams build the evidence and formulation work around that use, so there is a clear record for the teams that take the product into manufacturing.', '临床团队明确药品的使用场景。研发团队据此开展临床和制剂研究，并为接手生产的团队整理完整的研究记录。'])}</p>
          <a className="site-text-link" href="/research">{t(['Explore research', '查看研发业务'])}<ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </section>
      <section className="editorial-section shell" id="manufacturing" aria-labelledby="manufacturing-heading">
        <div className="editorial-aside">{t(['Manufacturing & release', '生产与质量放行'])}</div>
        <div className="editorial-body">
          <h2 id="manufacturing-heading">{t(['Every batch has a release record.', '每一批都有放行记录。'])}</h2>
          <p>{t(['Manufacturing completes the batch record and submits it for independent quality review. The batch stays out of available stock until the review is complete. If a record is incomplete, the supply team plans against stock that has already been released.', '生产团队完成批次记录，提交独立质量审核。审核完成后，批次才计入可用库存。记录欠缺时，供应团队依据已放行库存安排交付。'])}</p>
          <a className="site-text-link" href="/quality">{t(['Quality & safety', '质量与安全'])}<ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </section>
      <section className="editorial-section shell" id="distribution" aria-labelledby="distribution-heading">
        <div className="editorial-aside">{t(['Hospital delivery', '医疗机构交付'])}</div>
        <div className="editorial-body">
          <h2 id="distribution-heading">{t(['Keep the delivery commitment.', '兑现交付承诺。'])}</h2>
          <p>{t(['Regional teams assign released stock to hospital orders and coordinate scheduled deliveries. When availability changes, the team reviews allocations first and issues an update for the institutions affected.', '区域团队将已放行库存分配给医院订单，并协调按计划交付。可用库存变化时，团队先复核分配方案，再向受影响的机构发布更新。'])}</p>
          <a className="site-text-link" href="/disclosures?document=hospital-infusion-supply-update">{t(['Read the hospital infusion supply update', '查看医院输注用药供应更新'])}<ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </section>
    </>
  )
}

function Research({ language }: { language: Language }) {
  const t = (copy: Translation) => localize(copy, language)

  return (
    <>
      <PageIntro language={language} section={['Research', '研发']} title={['Research with a clear path to care.', '研究如何走向临床。']} description={['We work with clinical and production teams from the start. Each program has a defined use, an evidence plan, and a path to routine supply.', '我们从一开始就让临床团队和生产团队参与。每个项目都明确使用场景、研究计划和常规供应路径。']} />
      <section className="shell programme-section" aria-labelledby="programme-title">
        <h2 id="programme-title">{t(['Research programs', '研发项目'])}</h2>
        <ul className="programme-list">
          {researchPrograms.map((program) => (
            <li key={program.title[0]}>
              <div><h3>{t(program.title)}</h3><p>{t(program.description)}</p></div>
              <span className="programme-stage">{t(program.stage)}</span>
            </li>
          ))}
        </ul>
        <a className="site-text-link" href="/business#manufacturing">{t(['See how research moves into production', '了解研发如何进入生产'])}<ArrowUpRight size={16} aria-hidden="true" /></a>
      </section>
    </>
  )
}

function Quality({ language }: { language: Language }) {
  const t = (copy: Translation) => localize(copy, language)

  return (
    <>
      <PageIntro language={language} section={['Quality & Safety', '质量与安全']} title={['Quality follows the batch.', '质量责任贯穿每一批。']} description={['We maintain a quality record from manufacturing through release and delivery. Use this page to find published safety notices or raise a concern about a product.', '从生产、放行到交付，我们为每一批药品保留质量记录。你可以在这里查阅公开的安全通告，或报告产品问题。']} />
      <section className="shell quality-directory" aria-label={t(['Quality services', '质量服务'])}>
        <a href="/disclosures?type=safety"><div><h2>{t(['Product safety information', '产品安全信息'])}</h2><p>{t(['Find dated product notices and their affected regions.', '查看按日期发布的产品安全通告及其适用地区。'])}</p></div><ArrowUpRight size={24} aria-hidden="true" /></a>
        <a href="/quality/report"><div><h2>{t(['Report a product concern', '报告产品问题'])}</h2><p>{t(['See how the quality team would triage a product concern.', '体验质量团队如何接收和初步分类产品问题。'])}</p></div><ArrowUpRight size={24} aria-hidden="true" /></a>
        <a href="/quality/contact"><div><h2>{t(['Healthcare institution enquiries', '医疗机构联系'])}</h2><p>{t(['Find the enquiry form for supply, ordering, and quality documents.', '查看供应、订购及质量文件的机构咨询表单。'])}</p></div><ArrowUpRight size={24} aria-hidden="true" /></a>
        <a href="/disclosures"><div><h2>{t(['Quality policies and reports', '质量政策和报告'])}</h2><p>{t(['Browse company policies, updates, and published reports.', '浏览公司政策、更新和公开报告。'])}</p></div><ArrowUpRight size={24} aria-hidden="true" /></a>
      </section>
    </>
  )
}

function QualityForm({ language, enquiry = false }: { language: Language; enquiry?: boolean }) {
  const t = (copy: Translation) => localize(copy, language)
  const [submitted, setSubmitted] = useState(false)
  const description = enquiry
    ? ['See how we route hospital questions about orders, supply and documentation. Use fictional institution information in this demo.', '体验医院关于订购、供应和文件的咨询如何分派。请使用虚构的机构信息。'] as const
    : ['This demo shows what the quality team would need for an initial review. Use fictional product and batch information.', '此演示展示质量团队初步审查需要哪些信息。请使用虚构的产品和批次信息。'] as const
  const topics = enquiry ? enquiryTopics : issueTypes

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <PageIntro language={language} section={enquiry ? ['Institutional enquiries', '机构咨询'] : ['Product concern', '产品问题']} title={enquiry ? ['Healthcare institution enquiries.', '医疗机构联系。'] : ['Report a product concern.', '报告产品问题。']} description={description} />
      <section className="shell report-body" aria-label={t(enquiry ? ['Institutional enquiry form', '机构咨询表单'] : ['Product concern form', '产品问题表单'])}>
        {submitted ? (
          <div className="report-confirmation" role="status">
            <Check size={20} aria-hidden="true" />
            <div>
              <h2>{t(enquiry ? ['Demo enquiry complete.', '演示咨询已完成。'] : ['Demo report complete.', '演示报告已完成。'])}</h2>
              <p>{t(['Your entry stays in this browser as part of the demo.', '本次演示的填写内容仅在此浏览器内处理。'])}</p>
              <button className="site-text-link" type="button" onClick={() => setSubmitted(false)}>{t(enquiry ? ['Start another enquiry', '填写另一份咨询'] : ['Start another report', '填写另一份报告'])}<ArrowRight size={16} aria-hidden="true" /></button>
            </div>
          </div>
        ) : (
          <form className="report-form" onSubmit={submit}>
            <label>{t(enquiry ? ['Institution name', '机构名称'] : ['Product name', '产品名称'])}<input name="subject" required maxLength={100} /></label>
            <label>{t(enquiry ? ['Order reference (optional)', '订单编号（选填）'] : ['Batch reference (optional)', '批次编号（选填）'])}<input name="reference" maxLength={45} /></label>
            <label>{t(enquiry ? ['Enquiry topic', '咨询主题'] : ['Concern type', '问题类型'])}<select name="type" defaultValue="" required><option value="" disabled>{t(enquiry ? ['Select a topic', '选择咨询主题'] : ['Select a concern type', '选择问题类型'])}</option>{topics.map((topic) => <option key={topic.id} value={topic.id}>{t(topic.label)}</option>)}</select></label>
            <label>{t(['Description (optional)', '问题说明（选填）'])}<textarea name="description" rows={4} maxLength={400} /></label>
            <button className="site-button" type="submit">{t(enquiry ? ['Submit demo enquiry', '提交演示咨询'] : ['Submit demo report', '提交演示报告'])}<ArrowRight size={17} aria-hidden="true" /></button>
          </form>
        )}
      </section>
    </>
  )
}

export function PublicPage({ pathname, language }: {
  pathname: '/business' | '/research' | '/quality' | '/quality/report' | '/quality/contact'
  language: Language
}) {
  switch (pathname) {
    case '/business': return <Business language={language} />
    case '/research': return <Research language={language} />
    case '/quality': return <Quality language={language} />
    case '/quality/report': return <QualityForm language={language} />
    case '/quality/contact': return <QualityForm language={language} enquiry />
  }
}

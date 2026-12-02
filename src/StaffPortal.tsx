import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronRight, LockKeyhole } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import './staff.css'

type Language = 'en' | 'zh'
type Text = readonly [string, string]

type Queue = 'approvals' | 'release' | 'supply' | 'permissions'
type Role = 'supply' | 'quality'
type Status = 'review' | 'hold' | 'covered' | 'released' | 'available' | 'restricted'

interface StaffRecord {
  id: string
  title: Text
  status: Status
  summary?: Text
  fields?: readonly (readonly [Text, Text])[]
  publicNotice?: boolean
  acknowledge?: boolean
}

const labels = {
  approvals: ['Approvals', '审批队列'],
  release: ['Batch release', '批次放行'],
  supply: ['Supply exceptions', '供应异常'],
  permissions: ['Permissions', '访问权限'],
} as const satisfies Record<Queue, Text>

const statuses = {
  review: ['In review', '审核中'],
  hold: ['On hold', '暂缓放行'],
  covered: ['Deliveries covered', '交付已覆盖'],
  released: ['Released', '已放行'],
  available: ['Available', '可查看'],
  restricted: ['Restricted', '受限'],
} as const satisfies Record<Status, Text>

const roles = {
  supply: ['Supply Operations', '供应运营'],
  quality: ['Quality Reviewer', '质量审核员'],
} as const satisfies Record<Role, Text>

const sharedBatch = ['IV-26-1202', 'IV-26-1202'] as const
const sharedCase = ['SC-2026-118', 'SC-2026-118'] as const
const northAmerica = ['North America', '北美'] as const
const supplyDepartment = ['Regional Supply Operations', '区域供应运营部'] as const
const qualityDepartment = ['Batch Documentation Review', '批次文件审核组'] as const
const sourceReference = ['UMB-SU-2026-1202', 'UMB-SU-2026-1202'] as const

const records: Record<Queue, readonly StaffRecord[]> = {
  approvals: [
    {
      id: 'QA-2026-291',
      title: ['Infusion batch documentation exception', '输注用药批次文件异常'],
      status: 'review',
      summary: ['Quality Review is reconciling the outstanding controlled records. The batch remains on hold while the documentation review is open.', '质量审核组正在核对尚未完成的受控文件。文件审核完成前，该批次仍处于暂缓放行状态。'],
      fields: [
        [['Assigned to', '当前负责部门'], qualityDepartment],
        [['Batch', '批次'], sharedBatch],
        [['Supply case', '相关供应事件'], sharedCase],
        [['Next action', '下一步'], ['Complete the documentation check and log the disposition.', '完成文件核对并记录处理决定。']],
      ],
    },
    {
      id: 'OP-2026-084',
      title: ['December distribution handover', '十二月分销交接'],
      status: 'review',
      summary: ['Regional teams are confirming the handover timetable and who will own each delivery window.', '各区域团队正在确认交接时间表和每个配送时段的负责人。'],
      fields: [
        [['Assigned to', '当前负责部门'], supplyDepartment],
        [['Next action', '下一步'], ['Confirm the handover schedule.', '确认交接排期。']],
      ],
    },
  ],
  release: [
    {
      id: sharedBatch[0],
      title: ['Hospital infusion medicines', '医院输注用药'],
      status: 'hold',
      summary: ['Documentation review is incomplete. Quality Review has recorded no product quality finding. This batch is excluded from stock available to allocate.', '文件审核尚未完成。质量审核组已记录，目前未发现产品质量问题。该批次不计入可调拨库存。'],
      fields: [
        [['Assigned to', '当前负责部门'], qualityDepartment],
        [['Release condition', '放行条件'], ['Complete review and independent sign-off.', '完成审核并由独立审核人签核。']],
        [['Supply case', '相关供应事件'], sharedCase],
      ],
    },
    {
      id: 'IV-26-1129',
      title: ['Regional infusion stock', '区域输注用药库存'],
      status: 'released',
      summary: ['The batch has been released and forms part of the regional stock already allocated to scheduled deliveries.', '该批次已放行，属于已分配给计划交付的区域库存。'],
      fields: [
        [['Region', '适用区域'], northAmerica],
        [['Stock status', '库存状态'], ['Allocated to scheduled deliveries', '已分配给计划交付']],
      ],
    },
  ],
  supply: [
    {
      id: sharedCase[0],
      title: ['Hospital infusion supply coverage', '医院输注用药供应保障'],
      status: 'covered',
      summary: ['A batch is on hold for an incomplete documentation review. Previously released regional stock is already allocated to cover scheduled deliveries. No product quality finding has been recorded.', '一批输注用药因文件审核未完成而暂缓放行。已调拨先前放行的区域库存，以覆盖计划交付。目前未记录任何产品质量问题。'],
      fields: [
        [['Region', '适用区域'], northAmerica],
        [['On-hold batch', '暂缓批次'], sharedBatch],
        [['Coverage', '供应安排'], ['Scheduled deliveries covered by released stock.', '已放行库存覆盖计划交付。']],
        [['Review owner', '复核负责部门'], supplyDepartment],
        [['Review cadence', '复核频率'], ['Daily', '每日']],
        [['Public notice', '公开公告'], sourceReference],
      ],
      publicNotice: true,
      acknowledge: true,
    },
    {
      id: 'SC-2026-113',
      title: ['Receiving window adjustment', '收货时段调整'],
      status: 'covered',
      summary: ['A receiving appointment changed at the regional depot. The next delivery has been rescheduled within the agreed service window.', '区域仓库调整了收货预约。下一批交付已改期，仍在约定的服务窗口内。'],
      fields: [
        [['Region', '适用区域'], northAmerica],
        [['Review owner', '复核负责部门'], supplyDepartment],
      ],
    },
  ],
  permissions: [
    {
      id: 'ACC-WORKSPACE',
      title: ['Workspace role policies', '工作台角色权限'],
      status: 'available',
      summary: ['Both demo roles can review records. Supply Operations can acknowledge coverage. Quality Review can inspect batch-release conditions. Independent sign-off is required before release.', '两个演示角色均可查阅记录。供应运营可确认供应安排，质量审核员可查看批次放行条件。批次放行前须由独立审核人签核。'],
      fields: [
        [roles.supply, ['Read records and acknowledge supply coverage', '查看记录和确认供应安排']],
        [roles.quality, ['Read records and review release conditions', '查看记录和审核放行条件']],
      ],
    },
    {
      id: 'ACC-CORPORATE',
      title: ['Corporate access register', '企业访问权限名录'],
      status: 'restricted',
    },
  ],
}

const copy = {
  home: ['Corporate site', '企业官网'],
  title: ['Staff portal', '员工入口'],
  intro: ['Review approvals, batch release and regional supply exceptions in the employee workspace.', '在员工工作台查看审批、批次放行和区域供应异常。'],
  entry: ['Workspace access', '访问工作台'],
  entryNote: ['Open a demo session with sample records. No account or credentials are required.', '进入演示会话可查看示例记录，无需账户或登录凭据。'],
  enter: ['Open demo workspace', '进入演示工作台'],
  workspace: ['Operations workspace', '运营工作台'],
  session: ['Demo session', '演示会话'],
  role: ['Session role', '会话角色'],
  end: ['End demo', '结束演示'],
  queue: ['Work queues', '工作队列'],
  restrictedTitle: ['Access restricted', '访问受限'],
  restrictedDetail: ['This register requires corporate access administration. The current role cannot read its entries.', '该名录仅开放给企业访问管理员。当前角色无权查看条目。'],
  acknowledgement: ['Acknowledge coverage', '确认供应安排'],
  acknowledged: ['Coverage acknowledged in this demo session.', '已在此次演示会话中确认供应安排。'],
  acknowledgementDenied: ['Supply Operations can acknowledge coverage.', '供应运营角色可确认供应安排。'],
  notice: ['Read the public supply update', '查看公开供应更新'],
} as const satisfies Record<string, Text>

const queueIds = ['approvals', 'release', 'supply', 'permissions'] as const
const defaultQueue = 'supply'
const disclosureHref = '/disclosures?document=hospital-infusion-supply-update'

export function StaffPortal({ language }: { language: Language }) {
  const [open, setOpen] = useState(false)
  const [role, setRole] = useState<Role>('supply')
  const [queue, setQueue] = useState<Queue>(defaultQueue)
  const [selectedId, setSelectedId] = useState(records[defaultQueue][0].id)
  const [acknowledged, setAcknowledged] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const entry = useRef<HTMLButtonElement>(null)
  const acknowledgement = useRef<HTMLParagraphElement>(null)
  const returnFocus = useRef(false)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const t = (value: Text) => value[language === 'zh' ? 1 : 0]
  const record = records[queue].find(({ id }) => id === selectedId) ?? records[queue][0]
  const isRestricted = record.status === 'restricted'

  useEffect(() => {
    if (open) {
      heading.current?.focus()
    } else if (returnFocus.current) {
      entry.current?.focus()
      returnFocus.current = false
    }
  }, [open])

  useEffect(() => {
    if (acknowledged) acknowledgement.current?.focus()
  }, [acknowledged])

  function selectQueue(nextQueue: Queue) {
    setQueue(nextQueue)
    setSelectedId(records[nextQueue][0].id)
  }

  function handleTabKeys(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number
    if (event.key === 'ArrowRight') next = (index + 1) % queueIds.length
    else if (event.key === 'ArrowLeft') next = (index + queueIds.length - 1) % queueIds.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = queueIds.length - 1
    else return

    event.preventDefault()
    selectQueue(queueIds[next])
    tabs.current[next]?.focus()
  }

  function endSession() {
    returnFocus.current = true
    selectQueue(defaultQueue)
    setRole('supply')
    setAcknowledged(false)
    setOpen(false)
  }

  if (!open) {
    return (
      <section className="staff-entry" aria-labelledby="staff-title">
        <div className="shell staff-entry-inner">
          <div className="staff-entry-copy">
            <a className="staff-back" href="/"><ArrowLeft size={16} aria-hidden="true" />{t(copy.home)}</a>
            <h1 id="staff-title">{t(copy.title)}</h1>
            <p>{t(copy.intro)}</p>
          </div>
          <div className="staff-entry-access">
            <LockKeyhole size={22} strokeWidth={1.65} aria-hidden="true" />
            <h2>{t(copy.entry)}</h2>
            <p>{t(copy.entryNote)}</p>
            <button ref={entry} className="staff-primary" type="button" onClick={() => setOpen(true)}>
              {t(copy.enter)} <ArrowRight size={17} aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="staff-workspace shell" aria-labelledby="staff-workspace-title">
      <div className="staff-workspace-header">
        <div>
          <p>{t(copy.session)}</p>
          <h1 id="staff-workspace-title" ref={heading} tabIndex={-1}>{t(copy.workspace)}</h1>
        </div>
        <div className="staff-workspace-controls">
          <div>
            <label htmlFor="staff-session-role">{t(copy.role)}</label>
            <select id="staff-session-role" value={role} onChange={(event) => setRole(event.target.value as Role)}>
              <option value="supply">{t(roles.supply)}</option>
              <option value="quality">{t(roles.quality)}</option>
            </select>
          </div>
          <button type="button" className="staff-secondary" onClick={endSession}>{t(copy.end)}</button>
        </div>
      </div>
      <div className="staff-tabs" role="tablist" aria-label={t(copy.queue)}>
        {queueIds.map((item, index) => (
          <button
            key={item}
            ref={(element) => { tabs.current[index] = element }}
            id={`staff-tab-${item}`}
            aria-controls={`staff-queue-${item}`}
            aria-selected={queue === item}
            tabIndex={queue === item ? 0 : -1}
            role="tab"
            type="button"
            onClick={() => selectQueue(item)}
            onKeyDown={(event) => handleTabKeys(event, index)}
          >
            {t(labels[item])}
          </button>
        ))}
      </div>
      {queueIds.map((item) => (
        <div key={item} id={`staff-queue-${item}`} role="tabpanel" aria-labelledby={`staff-tab-${item}`} hidden={queue !== item}>
          {queue === item && (
            <div className="staff-desk">
              <div className="staff-records" role="group" aria-label={t(labels[queue])}>
                {records[item].map((entry) => (
                  <button key={entry.id} type="button" aria-pressed={record.id === entry.id} onClick={() => setSelectedId(entry.id)}>
                    <span className="staff-record-copy">
                      <small>{entry.id}</small>
                      <span>{t(entry.title)}</span>
                      <small>{t(statuses[entry.status])}</small>
                    </span>
                    <ChevronRight size={17} aria-hidden="true" />
                  </button>
                ))}
              </div>
              <article className="staff-detail" aria-labelledby="staff-record-title">
                <div className="staff-detail-top">
                  <p>{record.id}</p>
                  <span data-status={record.status} className="staff-state">{t(statuses[record.status])}</span>
                </div>
                <h2 id="staff-record-title">{t(record.title)}</h2>
                {isRestricted ? (
                  <div className="staff-restricted">
                    <LockKeyhole size={19} aria-hidden="true" />
                    <div><h3>{t(copy.restrictedTitle)}</h3><p>{t(copy.restrictedDetail)}</p></div>
                  </div>
                ) : (
                  <>
                    {record.summary && <p className="staff-detail-summary">{t(record.summary)}</p>}
                    {record.fields && (
                      <dl className="staff-record-fields">
                        {record.fields.map(([label, value]) => <div key={label[0]}><dt>{t(label)}</dt><dd>{t(value)}</dd></div>)}
                      </dl>
                    )}
                    {(record.publicNotice || record.acknowledge) && (
                      <div className="staff-detail-actions">
                        {record.publicNotice && <a href={disclosureHref}>{t(copy.notice)}<ArrowUpRight size={17} aria-hidden="true" /></a>}
                        {record.acknowledge && (
                          acknowledged ? (
                            <p ref={acknowledgement} className="staff-acknowledged" role="status" tabIndex={-1}><Check size={17} aria-hidden="true" />{t(copy.acknowledged)}</p>
                          ) : (
                            <div className="staff-acknowledgement-action">
                              <button type="button" className="staff-primary" disabled={role !== 'supply'} onClick={() => setAcknowledged(true)}>
                                {t(copy.acknowledgement)} <Check size={17} aria-hidden="true" />
                              </button>
                              {role !== 'supply' && <p>{t(copy.acknowledgementDenied)}</p>}
                            </div>
                          )
                        )}
                      </div>
                    )}
                  </>
                )}
              </article>
            </div>
          )}
        </div>
      ))}
    </section>
  )
}

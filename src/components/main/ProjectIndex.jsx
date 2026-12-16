// 프로젝트 목록 섹션: 아코디언 형태로 상세 표시
import { useState } from 'react'
import { FiArrowUpRight, FiPlus, FiGithub } from 'react-icons/fi'
import { projects } from 'src/data/profile'
import SectionLabel from 'src/components/common/SectionLabel'

// 상태 코드별 한글 표시
const statusText = { live: '운영 중', wip: '진행 중', archived: '종료' }

// 프로젝트 목록과 펼침 상태 관리
export default function ProjectIndex() {
  const [open, setOpen] = useState(0)

  return (
    <section id="work" className="scroll-mt-8">
{/* 섹션 제목과 프로젝트 개수 */}
      <div className="flex items-end justify-between pb-6">
        <SectionLabel no="01">Selected work</SectionLabel>
        <p className="font-mono text-xs text-muted">
          {String(projects.length).padStart(2, '0')} projects
        </p>
      </div>

      {/* 컬럼 헤더 */}
      <div className="hidden grid-cols-12 gap-4 border-t border-ink py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted md:grid">
        <span className="col-span-1">No.</span>
        <span className="col-span-5">Project</span>
        <span className="col-span-3">Role</span>
        <span className="col-span-2">Status</span>
        <span className="col-span-1 text-right">Year</span>
      </div>

{/* 프로젝트 행 목록 */}
      <ol className="border-t border-ink md:border-t-line">
        {projects.map((p, i) => (
          <Row
            key={i}
            index={i}
            project={p}
            isOpen={open === i}
            onToggle={() => setOpen(open === i ? null : i)}
          />
        ))}
      </ol>
    </section>
  )
}

// 프로젝트 한 줄: 클릭하면 상세가 펼쳐짐
function Row({ project: p, index, isOpen, onToggle }) {
  return (
    <li className="border-b border-line">
{/* 요약 행 (번호, 제목, 역할, 상태, 연도) */}
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className="group grid w-full grid-cols-12 items-baseline gap-4 py-6 text-left"
      >
        <span className="col-span-2 font-mono text-xs text-muted md:col-span-1">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="col-span-9 md:col-span-5">
          <span className="block font-serif text-3xl leading-tight transition-colors group-hover:text-signal sm:text-4xl">
            {p.title}
          </span>
          <span className="mt-1 block text-sm text-muted">{p.summary}</span>
        </span>
        <span className="col-span-1 flex justify-end md:hidden">
          <FiPlus className={`transition-transform ${isOpen ? 'rotate-45' : ''}`} />
        </span>
        <span className="hidden text-sm md:col-span-3 md:block">{p.role}</span>
        <span className="hidden md:col-span-2 md:block">
          <Status value={p.status} />
        </span>
        <span className="hidden items-center justify-end gap-3 font-mono text-xs md:col-span-1 md:flex">
          {p.year}
          <FiPlus className={`transition-transform ${isOpen ? 'rotate-45' : ''}`} />
        </span>
      </button>

{/* 펼쳐지는 상세 영역 */}
      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${
          isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">
          <div className="grid gap-8 pb-10 md:grid-cols-12 md:gap-4">
{/* 상세 설명 목록 */}
            <div className="md:col-span-5 md:col-start-2">
              <ul className="space-y-2 text-[15px] leading-relaxed">
                {p.details.map((d, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-[0.7em] h-px w-3 shrink-0 bg-signal" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>

{/* 기간, 스택, 상태 정보 */}
            <dl className="space-y-4 font-mono text-xs md:col-span-3">
              <div>
                <dt className="uppercase tracking-[0.14em] text-muted">Period</dt>
                <dd className="mt-1">{p.period}</dd>
              </div>
              <div>
                <dt className="uppercase tracking-[0.14em] text-muted">Stack</dt>
                <dd className="mt-1 flex flex-wrap gap-1.5">
                  {p.stack.map((s) => (
                    <span key={s} className="border border-line px-2 py-0.5">{s}</span>
                  ))}
                </dd>
              </div>
              <div className="md:hidden">
                <dt className="uppercase tracking-[0.14em] text-muted">Status</dt>
                <dd className="mt-1"><Status value={p.status} /></dd>
              </div>
            </dl>

{/* 사이트·코드 링크 */}
            <div className="flex gap-5 text-sm md:col-span-3 md:flex-col md:items-end md:gap-2">
              {p.links.live && (
                <a href={p.links.live} className="inline-flex items-center gap-1 underline-offset-4 hover:underline">
                  사이트 보기 <FiArrowUpRight />
                </a>
              )}
              {p.links.repo && (
                <a href={p.links.repo} className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline">
                  <FiGithub /> 코드
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </li>
  )
}

// 상태 점과 텍스트 표시
function Status({ value }) {
  const dot = {
    live: 'bg-emerald-600',
    wip: 'bg-signal',
    archived: 'bg-muted/50',
  }[value]
  return (
    <span className="inline-flex items-center gap-2 font-mono text-xs">
      <span className={`size-1.5 rounded-full ${dot}`} />
      {statusText[value]}
    </span>
  )
}

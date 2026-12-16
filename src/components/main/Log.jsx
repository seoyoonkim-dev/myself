// 근황 섹션: 최근 기록을 날짜순으로 표시
import { log } from 'src/data/profile'
import SectionLabel from 'src/components/common/SectionLabel'

// 날짜와 내용을 한 줄씩 렌더
export default function Log() {
  return (
    <section id="log" className="scroll-mt-8 md:col-span-4 md:col-start-9">
      <SectionLabel no="03">Log</SectionLabel>
      <ol className="mt-8">
        {log.map((l, i) => (
          <li key={i} className="flex gap-5 border-b border-line py-3 first:border-t">
            <span className="w-16 shrink-0 font-mono text-xs leading-6 text-muted">{l.date}</span>
            <span className="text-[15px] leading-6">{l.text}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}

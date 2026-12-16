// 기술 스택 섹션: 그룹별로 사용하는 기술 표시
import { stack } from 'src/data/profile'
import SectionLabel from 'src/components/common/SectionLabel'

// 그룹별 기술 아이콘 목록 렌더
export default function Stack() {
  return (
    <section id="stack" className="scroll-mt-8 md:col-span-7">
      <SectionLabel no="02">Stack</SectionLabel>
      <div className="mt-8 space-y-8">
        {stack.map((g) => (
          <div key={g.group} className="grid grid-cols-12 gap-4">
            <h3 className="col-span-12 text-sm text-muted sm:col-span-3">{g.group}</h3>
            <ul className="col-span-12 flex flex-wrap gap-x-6 gap-y-3 sm:col-span-9">
              {g.items.map(({ name, icon: Icon }) => (
                <li key={name} className="inline-flex items-center gap-2 text-[15px]">
                  <Icon className="text-lg" aria-hidden />
                  {name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

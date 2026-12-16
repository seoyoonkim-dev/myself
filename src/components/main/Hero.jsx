// 메인 상단 소개 영역: 이름, 소개글, 프로필 정보
import { profile } from 'src/data/profile'

// 이름, 소개글, 프로필 표 렌더
export default function Hero() {
  return (
    <section className="grid gap-10 pt-16 pb-24 md:grid-cols-12 md:pt-28">
{/* 큰 이름과 소개글 */}
      <div className="md:col-span-9">
        <h1 className="font-serif text-[clamp(2.25rem,7vw,5.5rem)] leading-[0.95] tracking-tight">
          {profile.name}
          <span className="text-signal">.</span>
        </h1>
        <p className="mt-10 max-w-xl text-lg leading-relaxed text-ink/80 sm:text-xl">
          {profile.intro}
        </p>
      </div>

{/* 소속·역할·위치·입사일·상태 표 */}
      <dl className="grid grid-cols-2 content-end gap-x-6 gap-y-5 font-mono text-xs md:col-span-3 md:grid-cols-1">
        <Meta label="소속">{profile.company}</Meta>
        <Meta label="역할">{profile.role}</Meta>
        <Meta label="위치">{profile.location}</Meta>
        <Meta label="입사일">{profile.joined}</Meta>
        <Meta label="상태">
          <span className="inline-flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-signal" />
            {profile.status}
          </span>
        </Meta>
      </dl>
    </section>
  )
}

// 프로필 표의 한 칸 (라벨 + 값)
function Meta({ label, children }) {
  return (
    <div className="border-t border-line pt-2">
      <dt className="uppercase tracking-[0.14em] text-muted">{label}</dt>
      <dd className="mt-1 font-sans text-sm text-ink">{children}</dd>
    </div>
  )
}

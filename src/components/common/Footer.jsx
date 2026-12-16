// 공통 푸터: 연락처 링크와 저작권 표시
import { FiArrowUpRight } from 'react-icons/fi'
import { profile } from 'src/data/profile'
import SectionLabel from 'src/components/common/SectionLabel'

// 연락 문구, 링크, 저작권 렌더
export default function Footer() {
  return (
    <footer id="contact" className="scroll-mt-8 border-t border-ink pt-20 pb-10">
      <SectionLabel no="04">Contact</SectionLabel>

{/* 외부 링크 목록 */}
      <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3">
        {profile.links.map(({ label, href, icon: Icon }) => (
          <li key={label}>
            <a
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              className="group inline-flex items-center gap-2 text-lg"
            >
              <Icon aria-hidden />
              <span className="underline-offset-4 group-hover:underline">{label}</span>
              <FiArrowUpRight className="text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal" />
            </a>
          </li>
        ))}
      </ul>

{/* 저작권과 맨 위로 가기 */}
      <div className="mt-24 flex justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <a href="#" className="hover:text-ink">Back to top ↑</a>
      </div>
    </footer>
  )
}

// 공통 헤더: 이름과 섹션 이동 메뉴
import { profile } from 'src/data/profile'

// 섹션 이동 메뉴 목록
const nav = [
  { href: '#work', label: 'Work' },
  { href: '#stack', label: 'Stack' },
  { href: '#log', label: 'Log' },
  { href: '#contact', label: 'Contact' },
]

// 이름과 메뉴 링크 렌더
export default function Header() {
  return (
    <header className="flex items-center justify-between py-6 font-mono text-xs uppercase tracking-[0.14em]">
      <a href="#" className="font-medium">{profile.name}</a>
      <nav className="flex gap-5 text-muted">
        {nav.map((n) => (
          <a key={n.href} href={n.href} className="transition-colors hover:text-ink">
            {n.label}
          </a>
        ))}
      </nav>
    </header>
  )
}

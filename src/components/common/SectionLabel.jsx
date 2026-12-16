// 섹션 라벨: 번호 / 제목 형태의 작은 머리글
// 번호와 제목을 한 줄로 렌더
export default function SectionLabel({ no, children }) {
  return (
    <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
      <span className="text-signal">{no}</span> / {children}
    </p>
  )
}

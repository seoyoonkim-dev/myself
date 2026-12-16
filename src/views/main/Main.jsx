// 메인 페이지 (/): 소개, 프로젝트, 기술 스택, 근황 표시
import Hero from "src/components/main/Hero";
import ProjectIndex from "src/components/main/ProjectIndex";
import Stack from "src/components/main/Stack";
import Log from "src/components/main/Log";

// 섹션을 위에서 아래 순서로 배치
export default function Main() {
  return (
    <>
      <Hero />
      <ProjectIndex />
      <div className="grid gap-16 border-t border-ink py-20 md:grid-cols-12 md:gap-8">
        <Stack />
        <Log />
      </div>
    </>
  );
}

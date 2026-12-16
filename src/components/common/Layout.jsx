// 공통 레이아웃: 헤더, 페이지 본문, 푸터 배치
import { Outlet } from "react-router-dom";
import Header from "src/components/common/Header";
import Footer from "src/components/common/Footer";

// 가운데 정렬 컨테이너에 라우트 화면을 끼워 넣음
export default function Layout() {
  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

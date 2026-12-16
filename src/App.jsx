// 전체 라우트 정의
import { Routes, Route } from "react-router-dom";
import Layout from "src/components/common/Layout";
import Main from "src/views/main/Main";
import NotFound from "src/views/NotFound";

// 공통 레이아웃 안에 메인 페이지, 그 외 경로는 404
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Main />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

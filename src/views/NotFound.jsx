// 404 페이지: 없는 경로로 들어왔을 때 안내
import { Link } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";

// 안내 문구와 메인으로 돌아가는 링크
export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-5 sm:px-8">
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
        <span className="text-signal">404</span> / Not found
      </p>
      <h1 className="mt-6 font-serif text-5xl leading-tight sm:text-7xl">
        페이지를 찾을 수 없어요<span className="text-signal">.</span>
      </h1>
      <Link to="/" className="mt-10 inline-flex items-center gap-2 text-lg underline-offset-4 hover:underline">
        <FiArrowLeft aria-hidden /> 메인으로 돌아가기
      </Link>
    </div>
  );
}

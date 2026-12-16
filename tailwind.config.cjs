// Tailwind 설정: 스캔 경로와 프로젝트 색상·폰트 정의
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      // 프로젝트 색상 팔레트
      colors: {
        paper: "#f3f1ec",
        ink: "#161513",
        muted: "#77736b",
        line: "#d9d5cc",
        signal: "#e4572e",
      },
      // 본문·제목·코드용 폰트
      fontFamily: {
        sans: ['"Pretendard Variable"', "Pretendard", "system-ui", "sans-serif"],
        serif: ['"Instrument Serif"', '"Pretendard Variable"', "serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
}

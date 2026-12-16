// 백엔드 API 공통 axios 인스턴스 (통신은 무조건 이걸로)
import axios from "axios";

// 개발은 vite 프록시, 빌드 후에는 VITE_API_BASE 사용
const baseURL = import.meta.env.VITE_API_BASE ?? "";

// 쿠키 포함, JSON 기본 헤더로 인스턴스 생성
const instance = axios.create({
  baseURL,
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
});

export default instance;

// 페이지 전체에 쓰이는 프로필·프로젝트·스택·근황 데이터
import { FiGithub, FiMail, FiAtSign } from 'react-icons/fi'
import {
  SiReact,
  SiNodedotjs,
  SiTailwindcss,
  SiJavascript,
  SiTypescript,
  SiVite,
  SiGit,
  SiFigma,
  SiPython,
  SiFastapi,
  SiPostgresql,
} from 'react-icons/si'

// 프로필 기본 정보와 외부 링크
export const profile = {
  name: 'KIMSEOYOON',
  company: 'cocoh',
  role: 'Developer',
  joined: '2026.12.01',
  location: 'Seoul, KR',
  intro: 'React로 화면을, FastAPI와 PostgreSQL로 API를 만드는 개발자입니다.',
  status: '새 프로젝트 이야기 환영',
  links: [
    { label: 'GitHub', href: 'https://github.com/', icon: FiGithub },
    { label: 'Email', href: 'mailto:hello@example.com', icon: FiMail },
    { label: 'Blog', href: '#', icon: FiAtSign },
  ],
}

// 프로젝트 목록 데이터 (status: 'live' | 'wip' | 'archived')
export const projects = [
  {
    year: '2026',
    title: '프로젝트 이름',
    summary: '한 줄 설명 — 무엇을, 누구를 위해 만들었는지.',
    role: '프론트엔드 · 기획',
    period: '2026.09 — 진행 중',
    status: 'wip',
    stack: ['React', 'Node.js', 'Tailwind'],
    details: [
      '어떤 문제를 풀려고 했는지',
      '내가 직접 맡은 부분',
      '결과나 배운 점',
    ],
    links: { repo: '#', live: '#' },
  },
  {
    year: '2026',
    title: '프로젝트 이름',
    summary: '한 줄 설명을 적어주세요.',
    role: '풀스택',
    period: '2026.03 — 2026.07',
    status: 'live',
    stack: ['React', 'Express', 'MongoDB'],
    details: ['문제', '역할', '결과'],
    links: { repo: '#', live: '#' },
  },
  {
    year: '2025',
    title: '프로젝트 이름',
    summary: '한 줄 설명을 적어주세요.',
    role: '프론트엔드',
    period: '2025.10 — 2025.12',
    status: 'archived',
    stack: ['JavaScript', 'HTML', 'CSS'],
    details: ['문제', '역할', '결과'],
    links: { repo: '#' },
  },
]

// 기술 스택 그룹 데이터
export const stack = [
  { group: '주로 쓰는 것', items: [
    { name: 'React', icon: SiReact },
    { name: 'Node.js', icon: SiNodedotjs },
    { name: 'Tailwind CSS', icon: SiTailwindcss },
    { name: 'JavaScript', icon: SiJavascript },
  ]},
  { group: '백엔드', items: [
    { name: 'Python', icon: SiPython },
    { name: 'FastAPI', icon: SiFastapi },
    { name: 'PostgreSQL', icon: SiPostgresql },
  ]},
  { group: '익숙해지는 중', items: [
    { name: 'TypeScript', icon: SiTypescript },
    { name: 'Vite', icon: SiVite },
  ]},
  { group: '도구', items: [
    { name: 'Git', icon: SiGit },
    { name: 'Figma', icon: SiFigma },
  ]},
]

// 지금 하고 있는 것 / 최근 기록
export const log = [
  { date: '2026.12', text: '포트폴리오 페이지 만드는 중' },
  { date: '2026.11', text: '여기에 최근 근황을 적어주세요' },
]
import { useEffect, useState } from "react";
import Highlights from "./Highlights";
import Projects from "./Projects";
import FieldExperience from "./FieldExperience";
import SectionTitle from "./SectionTitle";
import Closing from "./Closing";

/* ─── data ─────────────────────────────────────────────────────── */

const NAV_ITEMS = [
  { label: "직무 연결", href: "#about" },
  { label: "프로젝트", href: "#projects" },
  { label: "현장 경험", href: "#field" },
  { label: "프로필", href: "#profile" },
];

const STATS = [
  { value: "320족", label: "특판 출고 중 누락된 한 족을 찾아 회수" },
  { value: "6,040곳", label: "음식 분류를 바로잡은 식당 데이터" },
  { value: "약 5배", label: "평소보다 시간대 매출이 몰린 날, 밀린 공정 지원" },
];

const PROFILE = [
  { title: "프로필", rows: [["이름", "김경민"], ["지원 직무", "브랜드 온라인 채널 물류 관리"], ["연락처", "010-5820-0628"], ["이메일", "wkaksk1@naver.com"]] },
  { title: "경력", rows: [["2024.04 – 2026.06", "ABC마트"], ["2022.07 – 2023.10", "KFC"]] },
  { title: "교육", rows: [["2026.09.10 – 2027.03.12", "데이터와 AI 융합 미디어 혁신 과정 (수강 중)"]] },
  { title: "학력", rows: [["2015.03 – 2022.02", "동신대학교 유아교육학과 졸업"], ["2015.02", "고등학교 졸업"]] },
];

/* public/resume.pdf. 이력서를 고치면 이 파일을 바꿉니다. */
const RESUME_URL = `${import.meta.env.BASE_URL}resume.pdf`;

/* ─── navbar ────────────────────────────────────────────────────── */

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 nav-blur ${
      scrolled || menuOpen ? "bg-white/90 border-b border-gray-200" : ""
    }`}>
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#hero" className="font-bold text-lg tracking-tight text-gray-900">김경민</a>
        <ul className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors duration-200">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <a href="#contact" className="hidden md:inline-flex px-4 py-2 rounded bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-colors duration-200">
          연락하기
        </a>
        <button
          className="md:hidden text-gray-700 p-2"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={menuOpen}
        >
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2">
            {menuOpen
              ? <><line x1="4" y1="4" x2="18" y2="18"/><line x1="18" y1="4" x2="4" y2="18"/></>
              : <><line x1="3" y1="6" x2="19" y2="6"/><line x1="3" y1="11" x2="19" y2="11"/><line x1="3" y1="16" x2="19" y2="16"/></>}
          </svg>
        </button>
      </div>
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 px-6 py-4 flex flex-col gap-4">
          {[...NAV_ITEMS, { label: "연락처", href: "#contact" }].map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className="text-sm font-medium text-gray-600 hover:text-blue-600">
              {item.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

/* ─── hero ──────────────────────────────────────────────────────── */

function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center grid-bg hero-gradient overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 pt-28 pb-16 w-full grid md:grid-cols-2 gap-12 md:gap-16 items-center">
        <div>
          <p className="font-mono text-blue-600 text-xs tracking-[0.3em] uppercase mb-6 fade-up fade-up-1">Portfolio · 2026</p>
          <h1 className="font-black text-6xl md:text-7xl leading-[1.05] text-gray-900 mb-3 fade-up fade-up-2">김경민</h1>
          <p className="font-extrabold text-2xl md:text-3xl text-blue-600 mb-6 fade-up fade-up-2 break-keep">브랜드 온라인 채널 물류 관리 지원자</p>
          <p className="text-gray-600 text-lg leading-relaxed mb-8 fade-up fade-up-3 max-w-lg break-keep">
            매장에서는 <strong className="text-gray-900">사라진 신발 한 족</strong>을 끝까지 찾았고,
            프로젝트에서는 <strong className="text-gray-900">식당 6,040곳의 분류 오류</strong>를 바로잡았습니다.
            확인되지 않은 것을 그냥 넘기지 않습니다.
          </p>
          <div className="flex flex-wrap gap-3 fade-up fade-up-4">
            <a href="#projects" className="px-6 py-3 rounded bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-colors duration-200">
              프로젝트 보기
            </a>
            <a href="#field" className="px-6 py-3 rounded border border-blue-600 text-blue-600 hover:bg-blue-50 font-semibold text-sm transition-colors duration-200">
              현장 경험 보기
            </a>
            <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded border border-blue-600 text-blue-600 hover:bg-blue-50 font-semibold text-sm transition-colors duration-200">
              이력서 보기
            </a>
          </div>
        </div>
        <ul className="flex flex-col gap-3 md:gap-4 fade-up fade-up-3">
          {STATS.map((s) => (
            <li key={s.value} className="flex items-center gap-4 md:gap-6 rounded-xl px-5 md:px-7 py-4 md:py-5 bg-white card-glow">
              <span className="font-black text-2xl md:text-4xl text-gray-900 w-24 md:w-40 shrink-0">{s.value}</span>
              <span className="text-gray-600 font-semibold text-sm break-keep">{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ─── profile ───────────────────────────────────────────────────── */

function Profile() {
  return (
    <section id="profile" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <SectionTitle>프로필</SectionTitle>
        <div className="grid md:grid-cols-2 gap-6 mt-10">
          {PROFILE.map((g) => (
            <div key={g.title} className="rounded-xl p-6 bg-white card-glow">
              <h3 className="font-bold text-gray-900 mb-4">{g.title}</h3>
              <dl className="space-y-3">
                {g.rows.map(([k, v]) => (
                  <div key={k} className="flex flex-col sm:flex-row gap-1 sm:gap-4 text-sm">
                    <dt className="text-blue-600 sm:w-44 shrink-0">{k}</dt>
                    <dd className="text-gray-700 break-keep">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
        <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="inline-flex mt-8 px-6 py-3 rounded bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-colors duration-200">
          이력서 PDF 보기
        </a>
      </div>
    </section>
  );
}

/* ─── root ──────────────────────────────────────────────────────── */

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Highlights />
        <Projects />
        <FieldExperience />
        <Profile />
        <Closing />
      </main>
      <footer className="py-8 bg-white border-t border-gray-200 text-center text-xs text-gray-500">
        © 2026 김경민 · React와 Tailwind CSS로 만들었습니다
      </footer>
    </div>
  );
}

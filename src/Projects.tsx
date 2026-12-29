import { useEffect, useRef, useState } from "react";
import SectionTitle from "./SectionTitle";
import ProjectRole from "./ProjectRole";
import ProjectSummary from "./ProjectSummary";
import Troubleshooting from "./Troubleshooting";
import planShot from "./imports/deulgo/plan.webp";
import searchShot from "./imports/deulgo/search.webp";
import ownerShot from "./imports/deulgo/owner.webp";
import mypageShot from "./imports/deulgo/mypage.webp";

const META = "회식 장소·동선 계획 서비스 · 4인 팀 · 2026.12.08 – 12.22";

const OUTLINE = [
  ["문제", "닭갈비집이 ‘갈비’로 검색되고, 후기의 긍정·부정을 잘못 판정하는 일이 있었습니다."],
  ["한 일", "분류 규칙을 고쳐 식당 6,040곳을 다시 분류하고, 후기 분석에 KoELECTRA-small 모델을 적용했습니다."],
  ["결과", "같은 공개 후기 4,000건으로 쟀을 때 후기 분석 정확도가 89.3%에서 94.0%로 올랐습니다."],
];

const SHOTS = [
  { src: searchShot, title: "식당 검색", desc: "인원·예산·콜키지 조건으로 식당을 고르는 화면" },
  { src: planShot, title: "회식 계획", desc: "1차·2차 동선과 이동 시간을 보여주는 타임라인" },
  { src: ownerShot, title: "사장님 홈", desc: "예약 요청과 손님 후기를 확인하는 화면" },
  { src: mypageShot, title: "마이페이지", desc: "다가오는 예약과 지난 회식 기록" },
];

function Outline() {
  return (
    <dl className="space-y-4">
      {OUTLINE.map(([k, v]) => (
        <div key={k} className="sm:flex gap-4 text-sm leading-relaxed">
          <dt className="font-bold text-blue-600 sm:w-12 shrink-0 mb-1 sm:mb-0">{k}</dt>
          <dd className="text-gray-700 break-keep">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function ProjectModal({ onClose }: { onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const prev = document.body.style.overflow;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      opener?.focus();
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 md:p-6 bg-slate-900/60"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div role="dialog" aria-modal="true" aria-labelledby="deulgo-title" className="pop-in w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl bg-white shadow-2xl overflow-hidden">
        <header className="flex items-start justify-between gap-4 px-5 md:px-8 py-5 border-b border-gray-200">
          <div>
            <h3 id="deulgo-title" className="font-black text-2xl text-gray-900">들고모여</h3>
            <p className="text-sm text-gray-500 mt-1 break-keep">{META}</p>
          </div>
          <button ref={closeRef} onClick={onClose} aria-label="닫기" className="shrink-0 p-2 -mr-2 rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-100">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </header>

        <div className="overflow-y-auto overscroll-contain px-5 md:px-8 py-8 space-y-12">
          <Outline />

          <section>
            <h4 className="font-bold text-lg text-gray-900 mb-4">주요 화면</h4>
            <div className="grid sm:grid-cols-2 gap-5">
              {SHOTS.map((s) => (
                <figure key={s.title}>
                  <a href={s.src} target="_blank" rel="noopener noreferrer" aria-label={`${s.title} 화면 크게 보기`}>
                    <img src={s.src} alt={s.desc} width={1440} height={900} loading="lazy" className="w-full h-auto rounded-lg border border-gray-200 hover:border-blue-400 transition-colors" />
                  </a>
                  <figcaption className="mt-2 text-sm text-gray-600 break-keep"><strong className="text-gray-900">{s.title}</strong> · {s.desc}</figcaption>
                </figure>
              ))}
            </div>
            <p className="mt-4 text-xs text-gray-500">화면 속 식당과 예약은 시연용 예시 데이터입니다. 누르면 크게 볼 수 있습니다.</p>
          </section>

          <Troubleshooting />
          <ProjectRole />
          <ProjectSummary />
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [open, setOpen] = useState(false);

  return (
    <section id="projects" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <SectionTitle>프로젝트</SectionTitle>
        <article className="mt-10 rounded-2xl border border-gray-200 overflow-hidden grid lg:grid-cols-2">
          <div className="bg-gray-100 border-b lg:border-b-0 lg:border-r border-gray-200">
            <img src={planShot} alt="들고모여 회식 계획 화면" width={1440} height={900} className="w-full h-full object-cover object-left-top" />
          </div>
          <div className="p-6 md:p-10">
            <h3 className="font-black text-2xl text-gray-900">들고모여</h3>
            <p className="text-sm text-gray-500 mt-1 mb-6 break-keep">{META}</p>
            <Outline />
            <p className="text-sm text-gray-600 mt-6 pt-6 border-t border-gray-200 break-keep">
              <strong className="text-gray-900">맡은 역할</strong> · 화면 구현, 식당 데이터 분류, 후기 분석, 기획 문서
            </p>
            <button onClick={() => setOpen(true)} className="mt-6 px-6 py-3 rounded bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-colors duration-200">
              화면과 문제 해결 과정 보기
            </button>
          </div>
        </article>
      </div>
      {open && <ProjectModal onClose={() => setOpen(false)} />}
    </section>
  );
}

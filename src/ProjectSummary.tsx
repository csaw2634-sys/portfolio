/* GitHub 주소를 넣으면 링크가 나타납니다. */
const GITHUB_URL = "";

const ROWS: [string, string][] = [
  ["주제", "회식 모임 장소·동선 계획 서비스 ‘들고모여’. 조건으로 광주 식당을 찾고 1차·2차 동선을 짜서 링크로 공유합니다."],
  ["제안 배경", "회식이 짧고 소규모로 바뀌면서 장소를 고를 때 인원·예산·룸·콜키지 등 따질 조건이 늘었습니다."],
  ["목적", "장소 담당자의 검색과 확인 전화를 줄이고, 매장에는 단체 손님을 직접 받는 통로를 제공합니다."],
  ["개발 기간", "2026.12.08 ~ 2026.12.22 (기획발표 12.07)"],
  ["개발 인원", "4명 · 팀 점심연구소"],
];

/* [영역, 기술, 어디에·왜 썼는지] */
const STACK: [string, string, string][] = [
  ["언어", "JavaScript, SQL", "화면과 서버 로직은 JavaScript, 식당·예약·후기 데이터 조회는 SQL"],
  ["Front-end", "React 19, Vite 7", "손님·사장님·관리자 화면 구현, 개발 실행과 빌드"],
  ["지도", "카카오맵 JavaScript SDK", "식당 위치와 이동 경로를 화면에 표시"],
  ["Back-end", "Node.js, Express 5", "REST API 제공, 계획 생성과 후기 분석 처리"],
  ["인증", "JWT, bcrypt", "로그인 상태 확인, 비밀번호를 원문 그대로 저장하지 않기 위해 해시 처리"],
  ["메일", "nodemailer", "비밀번호 재설정 메일 발송"],
  ["DB", "MySQL 8", "식당·계획·예약·후기 데이터 저장"],
  ["AI", "나이브 베이즈, 감성 사전, KoELECTRA-small", "후기의 감성 분석. KoELECTRA-small은 분석 정확도를 높이기 위해 적용"],
  ["길찾기", "카카오모빌리티, T맵, ODsay", "차량(카카오모빌리티), 도보(T맵), 대중교통(ODsay) 이동 경로와 시간"],
  ["협업", "Figma, GitHub", "와이어프레임 작성(Figma), 코드 공유와 작업 기록(GitHub)"],
];

const FEATURES: [string, string][] = [
  ["식당 검색", "광주 5개 구 15,473곳을 인원·예산·콜키지 등으로 검색 (세부 조건은 일부 매장만 실제 값)"],
  ["계획 만들기", "방문 순서 추천, 이동 시간 타임라인, 막차 안내, 짧은 공유 링크"],
  ["예약과 후기", "등록 매장 예약 요청·수락, 항목별 후기 감성 분석"],
  ["역할별 화면", "손님·사장님·관리자 페이지와 권한 분리"],
];

function Rows({ title, rows }: { title: string; rows: [string, string][] }) {
  return (
    <div>
      <h5 className="font-bold text-gray-900 mb-3">{title}</h5>
      <dl className="space-y-3">
        {rows.map(([k, v]) => (
          <div key={k} className="sm:flex gap-4 text-sm leading-relaxed">
            <dt className="font-bold text-blue-600 sm:w-24 shrink-0">{k}</dt>
            <dd className="text-gray-600 break-keep">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function ProjectSummary() {
  return (
    <section>
      <details className="rounded-xl border border-gray-200">
        <summary className="cursor-pointer px-5 md:px-6 py-4 font-bold text-gray-900 hover:text-blue-600">프로젝트 개요와 기술 스택</summary>
        <div className="px-5 md:px-6 pb-6 pt-2 space-y-8">
          <Rows title="개요" rows={ROWS} />
          <Rows title="주요 기능" rows={FEATURES} />
          <Rows title="기술 스택" rows={STACK.map(([area, tech, use]) => [area, `${tech}. ${use}`])} />
        </div>
      </details>
      {GITHUB_URL && (
        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="inline-block mt-4 text-blue-600 font-bold text-sm">
          GitHub 저장소 보기
        </a>
      )}
    </section>
  );
}

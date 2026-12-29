const ROLES: { title: string; items: [string, string][] }[] = [
  { title: "화면", items: [
    ["검색 화면", "지역·인원·예산·콜키지 등 회식 장소를 고르는 조건을 다루는 화면"],
    ["지도 표시", "카카오맵 SDK를 사용해 식당 위치를 화면에 표시"],
    ["후기·마이페이지", "후기 화면, 마이페이지 수정, 지난 회식 기록 구현"],
  ] },
  { title: "기능", items: [
    ["회원 기능", "회원정보 수정·탈퇴, 비밀번호 찾기"],
    ["짧은 공유 링크", "회식 계획을 링크 하나로 동료에게 전달"],
    ["귀가·도보 안내", "광주 도시철도 1호선 막차 안내, T맵 도보 경로 연동"],
  ] },
  { title: "데이터", items: [
    ["수집·등록", "콜키지 매장 데이터 수집, 메뉴판·외관 사진 매칭 등록"],
    ["음식 분류", "규칙을 정리하고 예외 가게를 지정해 6,040곳 재분류"],
  ] },
  { title: "후기 분석", items: [
    ["규칙 개선", "감성 사전을 구절 단위로 고치고 후기 태그 규칙 개선"],
    ["모델 적용", "KoELECTRA-small 모델을 서버에 적용하고, 실패하면 기존 방식으로 자동 전환"],
  ] },
  { title: "문서", items: [
    ["기획", "기획서, 와이어프레임 작성"],
    ["검증·발표", "테스트케이스, 트러블슈팅 기록, 소개서 초안 작성, 발표 PPT 참여"],
  ] },
];

const KPT = [
  ["유지할 점", "정확도와 함께 파일 크기·속도·배포 가능 여부를 확인하기"],
  ["아쉬운 점", "평가 데이터를 늦게 정했고, 업무일지 시간이 실제와 맞기 어려웠음"],
  ["시도할 점", "실제 데이터 평가셋 먼저 정하기, 작업별 실제 시간 기록, 병합 후 주요 화면 확인"],
];

export default function ProjectRole() {
  return (
    <>
      <section>
        <h4 className="font-bold text-lg text-gray-900 mb-4">맡은 역할</h4>
        <div className="divide-y divide-gray-200 border-y border-gray-200">
          {ROLES.map((r) => (
            <div key={r.title} className="py-4 sm:flex gap-6">
              <h5 className="font-bold text-sm text-blue-600 sm:w-20 shrink-0 mb-2 sm:mb-0">{r.title}</h5>
              <ul className="space-y-1.5">
                {r.items.map(([k, v]) => (
                  <li key={k} className="text-sm text-gray-600 leading-relaxed break-keep"><strong className="text-gray-900">{k}</strong> · {v}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h4 className="font-bold text-lg text-gray-900 mb-4">회고</h4>
        <dl className="grid sm:grid-cols-3 gap-4">
          {KPT.map(([k, v]) => (
            <div key={k} className="rounded-lg bg-gray-50 p-4">
              <dt className="text-sm font-bold text-gray-900 mb-1">{k}</dt>
              <dd className="text-sm text-gray-600 leading-relaxed break-keep">{v}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}

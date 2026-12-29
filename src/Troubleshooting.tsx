const CASES = [
  {
    title: "데이터를 잃지 않고 테이블 12개 옮기기",
    rows: [
      ["상황", "명세서에 맞춰 테이블 12개의 이름과 컬럼을 바꿔야 했습니다. 실제 데이터가 든 공용 DB라 잘못 옮기면 되돌릴 수 없었습니다."],
      ["해결", "먼저 백업하고, 기존 테이블을 지우지 않는 방식으로 SQL을 작성했습니다. 임시 DB에서 복원, 생성, 이관, 건수 확인을 미리 돌려 보고 팀장 확인을 받았습니다."],
      ["결과", "임시 DB에서 API 65건과 스크립트 4개가 정상 동작하는 것을 확인했습니다."],
    ],
    link: "운영 중인 시스템을 바꿀 때도 백업, 예행연습, 건수 대조 순서로 확인하겠습니다.",
  },
  {
    title: "닭갈비집이 ‘갈비’로 검색되는 오류",
    rows: [
      ["원인", "가게 이름 속 글자를 단순히 찾아서, 다른 요리 이름 안에 든 글자까지 셌습니다."],
      ["해결", "이름에서 먼저 찾고 없을 때만 업종으로 짐작하도록 규칙을 고쳤습니다. 규칙으로 안 되는 43곳은 직접 지정했습니다."],
      ["결과", "식당 6,040곳을 다시 분류하고, 검색에도 같은 규칙을 적용했습니다."],
    ],
    link: "상품명과 분류가 어긋나는 원인을 찾아, 규칙과 예외로 나눠 관리하겠습니다.",
  },
];

const ACCURACY = [
  { step: "1차 · 팀원과 함께", change: "실제 후기 2,000건과 감성 사전 추가", before: 79.5, after: 88.9, set: "팀이 따로 떼어 둔 후기 4,000건" },
  { step: "2차", change: "KoELECTRA-small 모델 적용", before: 89.3, after: 94.0, set: "공개 후기 4,000건" },
];

const OTHERS = [
  ["검색을 빠르게 두 번 하면 이전 결과가 남음", "마지막 요청의 결과만 화면에 반영"],
  ["예산·좌석 값이 빈 식당에서 화면이 멈춤", "값이 있는 항목만 표시"],
  ["브랜치를 합친 뒤 사장님 화면 꾸밈이 사라짐", "빠진 괄호를 복구하고, 합친 뒤 주요 화면을 직접 열어 확인"],
];

function Bar({ label, value, strong = false }: { label: string; value: number; strong?: boolean }) {
  return (
    <div className="flex items-center gap-3 text-sm">
      <span className="w-6 shrink-0 text-gray-500">{label}</span>
      <div className="flex-1 h-2.5 rounded-full bg-gray-100 overflow-hidden">
        <div className={`h-full rounded-full ${strong ? "bg-blue-600" : "bg-gray-400"}`} style={{ width: `${value}%` }} />
      </div>
      <span className={`w-14 shrink-0 text-right font-bold ${strong ? "text-blue-600" : "text-gray-600"}`}>{value.toFixed(1)}%</span>
    </div>
  );
}

export default function Troubleshooting() {
  return (
    <section>
      <h4 className="font-bold text-lg text-gray-900 mb-4">문제 해결 과정</h4>
      <div className="space-y-5">
        {CASES.map((c) => (
          <article key={c.title} className="rounded-xl border border-gray-200 p-5 md:p-6">
            <h5 className="font-bold text-gray-900 mb-4 break-keep">{c.title}</h5>
            <dl className="space-y-3 mb-5">
              {c.rows.map(([k, v]) => (
                <div key={k} className="sm:flex gap-4 text-sm leading-relaxed">
                  <dt className="font-bold text-gray-900 sm:w-10 shrink-0">{k}</dt>
                  <dd className="text-gray-600 break-keep">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="rounded-lg bg-blue-50 px-4 py-3 text-sm font-medium text-blue-800 break-keep">{c.link}</p>
          </article>
        ))}

        <article className="rounded-xl border border-gray-200 p-5 md:p-6">
          <h5 className="font-bold text-gray-900 mb-1">후기 감정분석 정확도 높이기</h5>
          <p className="text-sm text-gray-600 leading-relaxed mb-5 break-keep">예시 문장만으로 학습한 첫 분석기는 실제 후기 말투를 잘 맞히지 못했습니다. 두 단계로 나눠 개선했습니다.</p>
          <div className="grid sm:grid-cols-2 gap-6">
            {ACCURACY.map((a) => (
              <div key={a.step}>
                <p className="text-xs text-gray-500">{a.step}</p>
                <p className="text-sm font-bold text-gray-900 mb-3 break-keep">{a.change}</p>
                <div className="space-y-2">
                  <Bar label="전" value={a.before} />
                  <Bar label="후" value={a.after} strong />
                </div>
                <p className="mt-3 text-xs text-gray-500">평가 데이터: {a.set}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 text-xs text-gray-500 leading-relaxed break-keep">단계마다 평가 데이터가 달라 따로 비교했습니다. 모두 학습에 쓰지 않은 후기로 잰 균형 정확도(긍정과 부정을 각각 맞힌 비율의 평균)입니다.</p>
        </article>

        <article className="rounded-xl border border-gray-200 p-5 md:p-6">
          <h5 className="font-bold text-gray-900 mb-4">그 밖에 해결한 문제</h5>
          <ul className="space-y-3">
            {OTHERS.map(([problem, fix]) => (
              <li key={problem} className="text-sm leading-relaxed break-keep">
                <span className="block text-gray-900">{problem}</span>
                <span className="block text-gray-600">해결: {fix}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}

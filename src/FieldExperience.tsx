import SectionTitle from "./SectionTitle";

const CASES = [
  {
    place: "신발 멀티샵", period: "2024.04 – 2026.06",
    title: "특판 320족 중 사라진 한 족을 찾다",
    rows: [
      ["상황", "인근 매장의 특판 행사에 신발 320족을 정리해 보내는 과정에서 한 족이 확인되지 않았습니다."],
      ["행동", "매장 창고를 확인한 뒤, 특판 매장에서 저희 매장이 보낸 물류박스를 모두 다시 확인했습니다. 매대에서 같은 디자인과 사이즈의 신발을 발견했지만 임의로 판단하지 않고 담당 점장님께 확인을 요청했습니다."],
      ["결과", "저희 매장에서만 보낸 상품임이 확인되어 신발을 되찾았습니다."],
    ],
    lesson: "온라인 물류에서도 출고부터 입고까지 수량을 대조해 누락을 줄이겠습니다.",
  },
  {
    place: "KFC", period: "2022.07 – 2023.10",
    title: "발주 누락을 수습하고 확인 절차를 바꾸다",
    rows: [
      ["상황", "매니저 1주일째, 점장님이 자리를 비워 혼자 매장을 맡은 동안 냉동제품 발주량이 부족해 곧 쓸 제품이 없다는 것을 알게 됐습니다."],
      ["행동", "인근 매장들에 연락해 여유분을 확인하고 필요한 수량을 지원받았습니다. 다음 날 수량 확인표를 최신 상태로 고쳤습니다."],
      ["결과", "발주 수량을 서류에 먼저 적어 검토한 뒤 발주하도록 순서를 바꿨습니다."],
    ],
    lesson: "재고 목록을 최신으로 유지하고, 발주 전에 수량을 한 번 더 확인하겠습니다.",
  },
  {
    place: "KFC", period: "2022.07 – 2023.10",
    title: "주문이 몰린 날, 막힌 공정을 돕다",
    rows: [
      ["상황", "주변 행사로 40만 원 선이던 시간대 매출이 200만 원까지 오르며 제품 제공이 20분 이상 늦어졌습니다."],
      ["행동", "1차 조리를 맡아 끝난 품목을 바로 다음 단계로 넘겼습니다. 다음 조리 전 빈 시간에는 식기를 세척하고 햄버거 제조를 도왔습니다."],
      ["결과", "팀원들과 함께 상황을 넘겼고, 그날 매출은 평소 230만 원보다 약 74% 많은 400만 원이었습니다."],
    ],
    lesson: "온라인 행사 기간에도 밀리는 공정을 먼저 파악해 고객에게 가는 시간을 줄이겠습니다.",
  },
];

export default function FieldExperience() {
  return (
    <section id="field" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <SectionTitle>현장 경험</SectionTitle>
        <div className="grid lg:grid-cols-3 gap-6 mt-10">
          {CASES.map((c) => (
            <article key={c.title} className="rounded-xl border border-gray-200 bg-white p-6 md:p-8 flex flex-col">
              <p className="text-sm text-gray-500 mb-2"><span className="font-bold text-blue-600">{c.place}</span> · {c.period}</p>
              <h3 className="font-bold text-xl text-gray-900 mb-6 break-keep">{c.title}</h3>
              <dl className="space-y-4 mb-6">
                {c.rows.map(([k, v]) => (
                  <div key={k} className="sm:flex gap-4 text-sm leading-relaxed">
                    <dt className="font-bold text-gray-900 sm:w-10 shrink-0 mb-1 sm:mb-0">{k}</dt>
                    <dd className="text-gray-600 break-keep">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-auto rounded-lg bg-blue-50 px-4 py-3 text-sm font-medium text-blue-800 leading-relaxed break-keep">{c.lesson}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

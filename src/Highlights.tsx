import SectionTitle from "./SectionTitle";

const CASES = [
  { title: "신발 멀티샵", action: "물류박스와 매대를 확인하고 담당 점장님께 확인 요청", job: "누락 상품 추적", href: "#field" },
  { title: "KFC", action: "수량 확인표를 최신화하고 발주 전 검토 단계 추가", job: "재고 확인과 발주", href: "#field" },
  { title: "KFC", action: "조리 사이 빈 시간에 밀린 공정 지원", job: "물량 급증 대응", href: "#field" },
  { title: "들고모여", action: "분류 규칙을 고치고 식당 6,040곳 재분류", job: "상품 정보 점검", href: "#projects" },
];

export default function Highlights() {
  return (
    <section id="about" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <SectionTitle>직무와 연결되는 경험</SectionTitle>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {CASES.map((c) => (
            <a key={c.job} href={c.href} className="block rounded-xl bg-white border border-gray-200 hover:border-blue-400 transition-colors p-6">
              <h3 className="font-bold text-xl text-blue-600 mb-4">{c.job}</h3>
              <p className="text-xs text-gray-500 mb-1">{c.title}에서 한 일</p>
              <p className="text-sm text-gray-700 leading-relaxed break-keep">{c.action}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

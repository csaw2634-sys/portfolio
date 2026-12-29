/* 주소를 넣으면 화면에 나타납니다. 예: "https://github.com/아이디" */
const GITHUB_URL = "";
const BLOG_URL = "";

const LINKS = [
  { label: "GitHub", value: GITHUB_URL, href: GITHUB_URL },
  { label: "연락처", value: "010-5820-0628", href: "tel:01058200628" },
  { label: "이메일", value: "wkaksk1@naver.com", href: "mailto:wkaksk1@naver.com" },
  { label: "개발 블로그", value: BLOG_URL, href: BLOG_URL },
].filter((l) => l.value);

export default function Closing() {
  return (
    <section id="contact" className="py-28 bg-gray-50">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <h2 className="font-black text-4xl text-gray-900 mb-6">감사합니다</h2>
        <p className="text-gray-600 leading-relaxed mb-10 break-keep">
          끝까지 읽어주셔서 감사합니다. 확인되지 않는 것은 끝까지 확인하는 태도로, 브랜드 온라인 채널 물류 관리에 보탬이 되겠습니다.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="rounded-xl bg-white border border-gray-200 hover:border-blue-400 p-5"
            >
              <span className="block text-xs text-gray-500 mb-1">{l.label}</span>
              <span className="block text-blue-600 font-bold break-all">{l.value}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

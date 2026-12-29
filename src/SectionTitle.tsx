export default function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <div className="section-line mb-3" />
      <h2 className="font-black text-3xl md:text-4xl text-gray-900 break-keep">{children}</h2>
    </div>
  );
}

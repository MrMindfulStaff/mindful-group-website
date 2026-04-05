const partners = [
  "LuminaGlobal",
  "Foundation.X",
  "GreenPath",
  "UnitySpace",
  "AuraWorks",
];

export default function Partners() {
  return (
    <section className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-8">
        <h3 className="text-center font-label text-xs font-bold tracking-[0.3em] text-on-surface-variant uppercase mb-16 opacity-60">
          Strategic Supporters &amp; Partners
        </h3>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
          {partners.map((partner) => (
            <span
              key={partner}
              className="text-2xl font-serif font-bold tracking-tighter text-primary"
            >
              {partner}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-[921px] flex items-center pt-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 z-10">
          <span className="font-label text-sm font-bold tracking-[0.2em] text-secondary uppercase mb-6 block">
            Evolving Human Potential
          </span>
          <h1 className="text-6xl md:text-8xl font-serif text-primary leading-[1.1] mb-8">
            Cultivating the <br />
            <span className="italic">Quiet Power</span> of <br />
            Community.
          </h1>
          <p className="text-xl text-on-surface-variant max-w-xl leading-relaxed mb-10 font-body">
            The Mindful Group is a digital sanctuary and collective dedicated to
            fostering mental clarity, social equity, and sustainable community
            growth through intentional design and luminous action.
          </p>
          <div className="flex flex-wrap gap-6">
            <button className="bg-primary text-on-primary px-8 py-4 rounded-lg font-medium flex items-center gap-2 group transition-all active:scale-95 active:opacity-80">
              Explore Our Programs
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </button>
            <button className="px-8 py-4 rounded-lg font-medium text-primary hover:bg-surface-container-low transition-all">
              View Annual Impact
            </button>
          </div>
        </div>
        <div className="lg:col-span-5 relative">
          <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden shadow-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt="Mindfulness - serene portrait of a person in meditation outdoors"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1Mw8g4eckK6PkCb1yCN-fMdTd6k5s7PGSXhE0gbJ9cEjJ_YOBv4LoE9TrWlE7Wthz08KEpinRc7jNTCxlUs2hYlLocCzg3g2uLcTF77BO5yr-5Xv4J-8XZ59_7e95RajSWG0TzFn9W6sYJi0SrvmWm5UwwMmAdahWHaxIMYVcSgUqchkpabKRxyiNptD3CvfB_EFTlHfT8xNw4oX-kw9SwrMBfwzu78bymF04C3TLrPL5YVebsoORUBe5EbayDeB-Nz4zYXbqhMqg"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent"></div>
          </div>
          {/* Floating Insight Card */}
          <div className="absolute -bottom-8 -left-8 bg-surface-container-lowest p-8 rounded-xl shadow-xl max-w-xs border-t-4 border-secondary">
            <span className="material-symbols-outlined text-secondary text-4xl mb-4">
              spa
            </span>
            <p className="font-serif text-xl italic text-primary">
              &ldquo;True impact starts within the silence of the mind.&rdquo;
            </p>
            <p className="text-sm font-medium mt-4 text-on-surface-variant opacity-70">
              — Collective Manifesto
            </p>
          </div>
        </div>
      </div>
      {/* Organic Background Element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-surface-container-low -z-10 rounded-l-[10rem]"></div>
    </section>
  );
}

export default function CallToAction() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary -z-10"></div>
      {/* Decorative Gradient */}
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-primary-container via-primary to-transparent opacity-60 -z-10"></div>
      <div className="max-w-4xl mx-auto px-8 text-center text-on-primary">
        <h2 className="text-5xl md:text-7xl font-serif mb-12">
          Will you help us illuminate the path?
        </h2>
        <p className="text-xl text-primary-fixed leading-relaxed mb-16 opacity-80">
          Your support directly funds programs that provide mental health
          resources and community empowerment tools to those who need them most.
        </p>
        <div className="flex flex-wrap justify-center gap-6">
          <button className="bg-secondary text-on-secondary px-10 py-5 rounded-lg text-lg font-medium shadow-lg hover:brightness-110 transition-all active:scale-95 active:opacity-80">
            Partner With Us
          </button>
          <button className="bg-surface-container-lowest text-primary px-10 py-5 rounded-lg text-lg font-medium shadow-lg hover:bg-surface transition-all active:scale-95 active:opacity-80">
            Donate Now
          </button>
        </div>
      </div>
    </section>
  );
}

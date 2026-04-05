export default function FeaturedStory() {
  return (
    <section className="py-32 bg-surface-container">
      <div className="max-w-7xl mx-auto px-8">
        <div className="bg-surface-container-lowest rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 shadow-2xl">
          <div className="p-12 md:p-20 flex flex-col justify-center">
            <span className="font-label text-xs font-bold tracking-[0.2em] text-secondary uppercase mb-6 block">
              Featured Story
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-primary leading-tight mb-8">
              The Ripple Effect: How One Garden Transformed a Neighborhood.
            </h2>
            <p className="text-lg text-on-surface-variant mb-10 leading-relaxed">
              Discover the story of Marcus and the East Side Collective, where a
              simple mindfulness practice led to the reclamation of a vacant lot,
              now producing 400lbs of fresh produce monthly.
            </p>
            <div>
              <button className="border-2 border-primary text-primary px-8 py-4 rounded-lg font-medium hover:bg-primary hover:text-on-primary transition-all active:scale-95 active:opacity-80">
                Read Full Story
              </button>
            </div>
          </div>
          <div className="relative min-h-[400px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt="Weathered hands holding a small green seedling"
              className="absolute inset-0 w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2yGlzK2EAmTJ0IV9B_Gt5HLuaPZFWVk9AxxxhGSHtgK8jb5xTiZcGg2JQ9mgK6P1uEye4swN47Hv5tQ_oSQxq432Q3fi7CWQcWorF_RXcxxZg9Jpgwdev4DH1Fk7AwfWljOaioq0kkMkThYE03EWe9b_edT76Neo51YsO0bpfXgKDNBAPHBn8kZ9toa442AlBIX7pg2lT42pFFMaCr71SgMkNEAZYrLZIshj-AaJJ99-miIqUuCqUUsZVsPSOaTOy-YD8UQiawsYc"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

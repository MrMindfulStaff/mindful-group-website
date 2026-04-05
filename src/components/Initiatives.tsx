const initiatives = [
  {
    title: "The Urban Sanctuary",
    description:
      "Establishing quiet spaces in high-density urban environments to provide mental refuge and community healing.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD8pVAPnsVE6zqWyoMWRBJ0GNEhrhczj5YONJotuQE-n_MVIBulOhzKK-ii95oirbrfIqpbfSKxAbRX08jH16tdYt79auN2UhYNAujc144CAgV3zLyLAVnw4-51f4d7eAZwHoNqk7s4CGB0DqB5_nxsLA1zDD1CNi5Hag2MaU_MQBu7gszelS_IBBHAhKujI-7AkZPrfsnfH9j4IHdUCxniENOir5BjQbCgnibOaQ0zbK3Et0cz9ol51ecLybq2zWwkDuEHSzijXuPS",
    alt: "Group of diverse people in a collaborative workshop",
  },
  {
    title: "Luminous Digital",
    description:
      "Bridging the technology gap by providing equipment and training to foster digital empowerment and literacy.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCDc3MhGQI4bzyoncyE-s8BjivejFxY9pLz4XML1Sdq46R0R21n70-m6rQqYaIOH3XsXblmMxhsD300die5ub1YeFp_f8sOitIFMcxfDgMsKbmHZn5Mk7NzvBq5GidTBa_aZIhz1FFLuTNDhHHCBkSfHrJF6RgZt2PUm6Lq2JQHGyeA3bUPMchQoMvndloC1mg4mas0_dtfau7idiSQQTBsw6hGzbRXA3mrLpRvzTh3R1aaG-JX9jThY888hGgtfyKEvlmBd_qm6jft",
    alt: "Abstract digital art representing connectivity",
  },
  {
    title: "Mindful Ecology",
    description:
      "Connecting mental well-being with environmental stewardship through community-led greening projects.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBoB4Z-hGlhNnZRBDyF0WtRbdCRvv-oJYqkO_Im43MMBVAAn_gZ8Nqqj1tueCzZWBjVmANW98j71zh5iP1DjkENGV4_eCttLmpkbeVhnoy4dWCbUAe3Ri6OZ9N3OB_PvhfkREqiin-iS9kplZ6GciVgdTAk-y7EhC9zpdJ9vyoToe9wuFQz0xe9jpgjC9muMrz6qjY9VjJUSv7MngZxXCEN5NRzf-koNGxa-RUYviugD6TUF8RR5Af8HWmWKWOE4ALTjMcD3cH49ZXE",
    alt: "Lush organic vegetable garden at sunrise",
  },
];

export default function Initiatives() {
  return (
    <section id="initiatives" className="py-32">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex justify-between items-end mb-16">
          <div>
            <span className="font-label text-xs font-bold tracking-[0.2em] text-secondary uppercase mb-4 block">
              Active Efforts
            </span>
            <h2 className="text-5xl font-serif text-primary">
              Current Initiatives
            </h2>
          </div>
          <a
            href="#"
            className="text-primary font-medium flex items-center gap-2 hover:opacity-70 transition-opacity"
          >
            View All Initiatives
            <span className="material-symbols-outlined">north_east</span>
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {initiatives.map((initiative) => (
            <div
              key={initiative.title}
              className="group bg-surface-container-lowest rounded-xl overflow-hidden hover:shadow-xl transition-all duration-500 border-t-4 border-transparent hover:border-secondary"
            >
              <div className="h-64 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  alt={initiative.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  src={initiative.image}
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-serif text-primary mb-4">
                  {initiative.title}
                </h3>
                <p className="text-on-surface-variant mb-6 text-sm leading-relaxed">
                  {initiative.description}
                </p>
                <button className="text-secondary font-bold text-sm uppercase tracking-widest flex items-center gap-2 group-hover:gap-3 transition-all">
                  Learn More{" "}
                  <span className="material-symbols-outlined text-sm">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

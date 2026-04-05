const metrics = [
  {
    value: "42k+",
    label: "Lives Impacted Yearly",
    description:
      "Meaningful engagement through our core programs and digital workshops.",
  },
  {
    value: "150+",
    label: "Strategic Partners",
    description:
      "Global and local organizations united for sustainable change.",
  },
  {
    value: "$3.2M",
    label: "Resources Deployed",
    description:
      "Invested directly into community-led initiatives and growth.",
  },
  {
    value: "12",
    label: "Active Initiatives",
    description:
      "From urban meditation centers to digital literacy programs.",
  },
];

export default function ImpactMetrics() {
  return (
    <section className="py-24 bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {metrics.map((metric) => (
            <div key={metric.label} className="space-y-4">
              <div className="text-5xl font-serif text-secondary">
                {metric.value}
              </div>
              <p className="font-label text-xs uppercase tracking-widest text-on-surface-variant font-bold">
                {metric.label}
              </p>
              <p className="text-sm text-on-surface-variant">
                {metric.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

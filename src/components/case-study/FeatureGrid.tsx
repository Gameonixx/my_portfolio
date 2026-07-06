type Feature = { title: string; description: string };

export default function FeatureGrid({ features, index }: { features?: Feature[], index: string }) {
  if (!features || features.length === 0) return null;

  return (
    <section>
      <h2 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] uppercase mb-8 md:mb-12 pb-4 border-b border-[var(--grid-line)]">
        {index} / Features
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 md:gap-x-12 gap-y-10 md:gap-y-16">
        {features.map((feature, i) => (
          <div key={i} className="border-t-2 border-[var(--text-primary)] pt-4 md:pt-6">
            <h3 className="font-display text-[clamp(1.5rem,4vw,2.25rem)] uppercase mb-3 md:mb-4">{feature.title}</h3>
            <p className="font-sans text-[clamp(0.9rem,1.5vw,1rem)] text-[var(--text-secondary)] leading-relaxed text-balance">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

type Challenge = { title: string; description: string };

export default function ChallengeSection({ challenges, index }: { challenges?: Challenge[], index: string }) {
  if (!challenges || challenges.length === 0) return null;

  return (
    <section>
      <h2 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] uppercase mb-8 md:mb-12 pb-4 border-b border-[var(--grid-line)]">
        {index} / Challenges
      </h2>
      <div className="flex flex-col gap-8 md:gap-12">
        {challenges.map((challenge, i) => (
          <div key={i}>
            <h3 className="font-display text-[clamp(1.25rem,3vw,2rem)] uppercase mb-3 md:mb-4 text-[var(--accent-red)]">
              {challenge.title}
            </h3>
            <p className="font-sans text-[clamp(0.9rem,1.5vw,1rem)] text-[var(--text-primary)] leading-relaxed text-balance">
              {challenge.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

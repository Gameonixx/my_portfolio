type Lesson = { title: string; description: string };

export default function LessonsLearnedSection({ lessons, index }: { lessons?: Lesson[], index: string }) {
  if (!lessons || lessons.length === 0) return null;

  return (
    <section>
      <h2 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] uppercase mb-8 md:mb-12 pb-4 border-b border-[var(--grid-line)]">
        {index} / Lessons Learned
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        {lessons.map((lesson, i) => (
          <div key={i} className="bg-[var(--paper-warm)] p-6 md:p-8 border border-[var(--text-primary)]">
            <h3 className="font-display text-[clamp(1.5rem,3vw,2rem)] uppercase mb-4 text-[var(--accent-red)]">
              {lesson.title}
            </h3>
            <p className="font-sans text-[clamp(0.9rem,1.2vw,1rem)] text-[var(--text-primary)] leading-relaxed text-balance">
              {lesson.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

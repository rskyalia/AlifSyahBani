const experiences = [
  ["Software development apprenticeship at E-Solusindo Software House", "July 2025 – December 2025"],
  ["School seminar moderator and master of ceremonies", "August 2024 – August 2025"],
  ["Head of the English department, language club", "August 2024 – August 2025"],
];

const awards = [
  ["Second place, Jember news anchor competition, BIG SMK Jatim Cup 2", "September 2025"],
  ["Second place, district English speech competition, Bahana Muharram", "July 2025"],
  ["Provincial news anchor finalist, BIG SMK Jatim Cup 1 at Brawijaya University", "November 2024"],
  ["First place, Jember news anchor competition, BIG SMK Jatim Cup 1", "November 2024"],
  ["Second place, district English speech competition, Bahana Muharram", "August 2024"],
  ["Third place, storytelling competition, E-Fest UNARS", "August 2023"],
];

function Timeline({ title, items }: { title: string; items: string[][] }) {
  return (
    <section>
      <h2 className="section-title mb-8">{title}</h2>
      <ol className="space-y-6">
        {items.map(([name, date]) => (
          <li key={name + date} className="timeline-item">
            <p className="text-sm font-semibold text-[var(--accent)]">{date}</p>
            <p className="mt-1 text-lg leading-snug">{name}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function ExperienceAwards() {
  return (
    <div id="experience" className="shell grid md:grid-cols-2 gap-14 pb-16 md:pb-24">
      <Timeline title="Experience" items={experiences} />
      <Timeline title="Awards" items={awards} />
    </div>
  );
}

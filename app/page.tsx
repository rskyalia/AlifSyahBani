import PageFrame from "@/components/PageFrame";
import Hero from "@/components/Hero";
import ExperienceAwards from "@/components/ExperienceAwards";
import StatsCounter from "@/components/StatsCounter";

const stats = [
  { value: 3, suffix: "+", label: "Years Coding" },
  { value: 10, suffix: "+", label: "Projects Built" },
  { value: 5, suffix: "+", label: "Awards Won" },
];

export default function Home() {
  return (
    <PageFrame scene="orbit">
      <main>
        <Hero />
        <div id="highlights" className="shell highlights">
          <StatsCounter stats={stats} />
        </div>
        <ExperienceAwards />
      </main>
    </PageFrame>
  );
}

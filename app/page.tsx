import PageFrame from "@/components/PageFrame";
import Hero from "@/components/Hero";
import ExperienceAwards from "@/components/ExperienceAwards";

export default function Home() {
  return (
    <PageFrame scene="orbit">
      <main>
        <Hero />
        <ExperienceAwards />
      </main>
    </PageFrame>
  );
}

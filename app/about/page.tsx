import AboutBio from "@/components/AboutBio";
import AboutPhoto from "@/components/AboutPhoto";
import SpotifyCard from "@/components/SpotifyCard";
import PageFrame from "@/components/PageFrame";
import SectionHeader from "@/components/SectionHeader";

export const metadata = { title: "About" };

const tracks = [
  { id: "0otRX6Z89qKkHkQ9OqJpKt", title: "Car’s Outside", artist: "James Arthur" },
  { id: "04S1pkp1VaIqjg8zZqknR5", title: "Enchanted", artist: "Taylor Swift" },
  { id: "4aT6vP9y2eDjxmRGm5ZqSC", title: "Location Unknown (Brooklyn Session)", artist: "HONNE, BEKA" },
  { id: "4s76r7AbquJcTccqJiqdVu", title: "Hold Me Down", artist: "Daniel Caesar" },
  { id: "4RAOI1etsgbh5NP3T5R8rN", title: "I Don’t Love You", artist: "My Chemical Romance" },
  { id: "1daDRI9ahBonbWD8YcxOIB", title: "Angels Like You", artist: "Miley Cyrus" },
];

export default function AboutPage() {
  return (
    <PageFrame scene="galaxy">
      <main className="shell pb-20">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
            <AboutBio />
            <AboutPhoto />
          </div>
          <section className="music mt-16 md:mt-28">
            <SectionHeader title="On repeat" />
            <ul>
              {tracks.map(track => <SpotifyCard key={track.id} {...track} />)}
            </ul>
          </section>
        </div>
      </main>
    </PageFrame>
  );
}

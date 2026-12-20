import AboutBio from "@/components/AboutBio";
import "./about.css";
import SpotifyCard from "@/components/SpotifyCard";
import PageFrame from "@/components/PageFrame";
import SectionHeader from "@/components/SectionHeader";
import { AudioLines } from "lucide-react";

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
<<<<<<< HEAD
      <main className="shell about-page">
        <div className="about-profile">
          <header>
            <p className="section-label">About me</p>
            <h1 className="section-title">Muhammad <span>Alif Sya’bani</span></h1>
          </header>
          <AboutPhoto />
          <AboutBio />
        </div>
        <section className="music">
          <div className="music-heading">
            <AudioLines size={26} aria-hidden="true" />
            <SectionHeader title="On repeat" />
          </div>
=======
      <main className="about-page pb-20">
        <AboutBio />
        <section className="music shell mt-16 md:mt-28">
          <SectionHeader title="On repeat" />
>>>>>>> 52c2ae18cf29bf80b4d9b8a171e8d94490209769
          <ul>
            {tracks.map(track => <SpotifyCard key={track.id} {...track} />)}
          </ul>
        </section>
      </main>
    </PageFrame>
  );
}

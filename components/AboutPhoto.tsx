import Image from "next/image";

export default function AboutPhoto() {
  return (
    <Image
      width={900}
      height={1600}
      sizes="(max-width: 767px) 90vw, (max-width: 1100px) 38vw, 416px"
      src="/about/fotodiri.jpg"
      alt="Alif speaking into a microphone while moderating a seminar."
      preload
      className="about-photo"
    />
  );
}

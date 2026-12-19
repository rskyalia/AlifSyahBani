import Image from "next/image";

export default function AboutPhoto() {
  return (
    <Image
      width={900}
      height={1600}
      sizes="(max-width: 767px) 250px, 380px"
      src="/about/fotodiri.jpg"
      alt="Muhammad Alif Sya’bani"
      preload
      className="w-full h-auto max-w-[250px] md:max-w-[380px] mx-auto md:mr-0 rounded-2xl"
    />
  );
}

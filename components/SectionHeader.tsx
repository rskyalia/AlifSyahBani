type Props = {
  title: string;
  level?: "h1" | "h2";
};

export default function SectionHeader({ title, level: Heading = "h2" }: Props) {
  return <Heading className="section-title">{title}</Heading>;
}

import Section from "@/components/Section";
import { aboutParagraphs } from "@/lib/data";

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="space-y-4 text-base leading-relaxed text-graphite">
        {aboutParagraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </Section>
  );
}

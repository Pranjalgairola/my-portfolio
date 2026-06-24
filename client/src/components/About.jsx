import SectionHeading from "./SectionHeading";
import FadeIn from "./FadeIn";
import "./About.css";

export default function About({ summary }) {
  return (
    <section className="section about" id="about">
      <FadeIn className="section-inner">
        <SectionHeading number="01" title="About" />
        <p className="about-text">{summary}</p>
      </FadeIn>
    </section>
  );
}

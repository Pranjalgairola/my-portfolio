import SectionHeading from "./SectionHeading";
import FadeIn from "./FadeIn";
import "./Achievements.css";

export default function Achievements({ achievements }) {
  if (!achievements?.length) return null;

  return (
    <section className="section achievements" id="achievements">
      <div className="section-inner">
        <FadeIn>
          <SectionHeading number="03" title="Achievements" />
        </FadeIn>
        <div className="achievements-list">
          {achievements.map((item, i) => (
            <FadeIn key={i} delay={i * 120} className="achievement-card">
              <div className="achievement-header">
                <h3 className="achievement-title">{item.title}</h3>
                {item.period && (
                  <span className="achievement-period">{item.period}</span>
                )}
              </div>
              <p className="achievement-desc">{item.description}</p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

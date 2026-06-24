import SectionHeading from "./SectionHeading";
import FadeIn from "./FadeIn";
import "./Education.css";

export default function Education({ education }) {
  return (
    <section className="section education" id="education">
      <div className="section-inner">
        <FadeIn>
          <SectionHeading number="05" title="Education" />
        </FadeIn>
        <div className="education-list">
          {education.map((edu, i) => (
            <FadeIn key={i} delay={i * 120} className="education-card">
              <div className="education-header">
                <h3 className="education-degree">{edu.degree}</h3>
                <span className="education-period">{edu.period}</span>
              </div>
              <p className="education-institution">{edu.institution}</p>
              {edu.details && <p className="education-details">{edu.details}</p>}
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

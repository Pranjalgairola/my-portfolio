import SectionHeading from "./SectionHeading";
import FadeIn from "./FadeIn";
import "./Skills.css";

export default function Skills({ skills }) {
  return (
    <section className="section skills" id="skills">
      <div className="section-inner">
        <FadeIn>
          <SectionHeading number="02" title="Skills" />
        </FadeIn>
        <div className="skills-grid">
          {skills.map((group, i) => (
            <FadeIn key={group.category} delay={i * 100} className="skill-group">
              <h3 className="skill-category">{group.category}</h3>
              <div className="skill-tags">
                {group.items.map((skill) => (
                  <span key={skill} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

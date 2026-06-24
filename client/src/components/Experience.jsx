import SectionHeading from "./SectionHeading";
import "./Experience.css";

export default function Experience({ experience }) {
  return (
    <section className="section experience" id="experience">
      <div className="section-inner">
        <SectionHeading number="03" title="Experience" />
        <div className="timeline">
          {experience.map((job, i) => (
            <div key={i} className="timeline-item">
              <div className="timeline-marker" />
              <div className="timeline-content">
                <div className="timeline-header">
                  <div>
                    <h3 className="timeline-role">{job.role}</h3>
                    <p className="timeline-company">{job.company}</p>
                  </div>
                  <span className="timeline-period">{job.period}</span>
                </div>
                <p className="timeline-desc">{job.description}</p>
                {job.highlights?.length > 0 && (
                  <ul className="timeline-highlights">
                    {job.highlights.map((item, j) => (
                      <li key={j}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

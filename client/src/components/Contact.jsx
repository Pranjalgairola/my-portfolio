import SectionHeading from "./SectionHeading";
import FadeIn from "./FadeIn";
import "./Contact.css";

export default function Contact({ profile }) {
  return (
    <section className="section contact" id="contact">
      <div className="section-inner contact-inner">
        <FadeIn>
          <SectionHeading number="06" title="Contact" />
        </FadeIn>
        <FadeIn delay={100}>
          <p className="contact-text">
            Interested in working together? Feel free to reach out.
          </p>
        </FadeIn>

        <div className="contact-links">
          {profile.email && (
            <FadeIn delay={200}>
              <a href={`mailto:${profile.email}`} className="contact-item">
                <span className="contact-label">Email</span>
                <span className="contact-value">{profile.email}</span>
              </a>
            </FadeIn>
          )}
          {profile.phone && (
            <FadeIn delay={300}>
              <a href={`tel:${profile.phone}`} className="contact-item">
                <span className="contact-label">Phone</span>
                <span className="contact-value">{profile.phone}</span>
              </a>
            </FadeIn>
          )}
          {profile.location && (
            <FadeIn delay={profile.phone ? 400 : 300}>
              <div className="contact-item">
                <span className="contact-label">Location</span>
                <span className="contact-value">{profile.location}</span>
              </div>
            </FadeIn>
          )}
        </div>

        <FadeIn delay={500}>
          <a href={`mailto:${profile.email}`} className="btn btn-primary contact-cta">
            Say Hello
          </a>
        </FadeIn>
      </div>
    </section>
  );
}

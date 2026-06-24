import "./SectionHeading.css";

export default function SectionHeading({ number, title }) {
  return (
    <div className="section-heading">
      <span className="section-number">{number}</span>
      <h2 className="section-title">{title}</h2>
      <div className="section-line" />
    </div>
  );
}

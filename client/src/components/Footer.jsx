import FadeIn from "./FadeIn";
import "./Footer.css";

export default function Footer({ name }) {
  const year = new Date().getFullYear();

  return (
    <FadeIn as="footer" className="footer">
      <p>
        &copy; {year} {name}. Built with React & Node.js
      </p>
    </FadeIn>
  );
}

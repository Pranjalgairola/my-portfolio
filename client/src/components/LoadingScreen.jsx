import { useState, useEffect } from "react";
import "./LoadingScreen.css";

export default function LoadingScreen({ onComplete, name }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState("enter");

  useEffect(() => {
    const duration = 2800;
    const interval = 30;
    const steps = duration / interval;
    let current = 0;

    const timer = setInterval(() => {
      current++;
      const eased = 1 - Math.pow(1 - current / steps, 3);
      setProgress(Math.min(eased * 100, 100));

      if (current >= steps) {
        clearInterval(timer);
        setPhase("exit");
        setTimeout(onComplete, 600);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete]);

  const displayName = name || "Portfolio";

  return (
    <div className={`loading-screen ${phase}`}>
      <div className="loading-content">
        <div className="loading-logo">
          <span className="logo-bracket">{"<"}</span>
          <span className="logo-text">{displayName.split(" ")[0]}</span>
          <span className="logo-bracket">{"/>"}</span>
        </div>

        <div className="loading-bar-container">
          <div className="loading-bar" style={{ width: `${progress}%` }} />
        </div>

        <p className="loading-percent">{Math.round(progress)}%</p>
      </div>

      <div className="loading-grid" aria-hidden="true" />
    </div>
  );
}

import { useState, useEffect } from "react";
import LoadingScreen from "./components/LoadingScreen";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Achievements from "./components/Achievements";
import Education from "./components/Education";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const [loading, setLoading] = useState(true);
  const [portfolio, setPortfolio] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("/api/portfolio")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load portfolio");
        return res.json();
      })
      .then((data) => setPortfolio(data))
      .catch((err) => setError(err.message));
  }, []);

  const handleLoadingComplete = () => {
    setLoading(false);
  };

  if (loading) {
    return (
      <LoadingScreen
        onComplete={handleLoadingComplete}
        name={portfolio?.profile?.name}
      />
    );
  }

  if (error) {
    return (
      <div className="error-screen">
        <p className="error-text">Could not load portfolio data.</p>
        <p className="error-sub">{error}</p>
        <p className="error-sub">Make sure the server is running on port 5000.</p>
      </div>
    );
  }

  if (!portfolio) {
    return (
      <div className="error-screen">
        <p className="error-text">Loading portfolio...</p>
      </div>
    );
  }

  return (
    <div className="app">
      <Navbar name={portfolio.profile.name} />
      <main>
        <Hero profile={portfolio.profile} />
        <About summary={portfolio.profile.summary} />
        <Skills skills={portfolio.skills} />
        {portfolio.experience?.length > 0 && (
          <Experience experience={portfolio.experience} />
        )}
        <Achievements achievements={portfolio.achievements} />
        <Projects projects={portfolio.projects} />
        <Education education={portfolio.education} />
        <Contact profile={portfolio.profile} />
      </main>
      <Footer name={portfolio.profile.name} />
    </div>
  );
}

export default App;

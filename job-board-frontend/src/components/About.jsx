import React, { useState, useEffect } from 'react';
import './About.css';

// A custom hook for the count-up animation
const useCountUp = (end, duration) => {
  const [count, setCount] = useState(0);
  const stepTime = Math.abs(Math.floor(duration / end));

  useEffect(() => {
    const timer = setInterval(() => {
      setCount(prevCount => {
        if (prevCount < end) {
          return prevCount + 1;
        } else {
          clearInterval(timer);
          return prevCount;
        }
      });
    }, stepTime);

    return () => clearInterval(timer);
  }, [end, stepTime]);

  return count;
};

function About() {
  // Use the custom hook for dynamic stats
  const jobsPosted = useCountUp(1253, 2000);
  const companies = useCountUp(850, 2000);
  const candidates = useCountUp(4512, 2000);

  return (
    <div className="about-container">
      <div className="about-hero">
        <h1>About JobBoard</h1>
        <p>Connecting talent with opportunity since 2025.</p>
      </div>

      <section className="about-section">
        <div className="mission-layout">
          <div className="mission-text">
            <h2>Our Mission</h2>
            <p>
              To streamline the hiring process for both companies and job seekers. We believe that finding the right fit should be a simple, transparent, and efficient experience. We are dedicated to building a platform that empowers growth and fosters professional connections.
            </p>
          </div>
          <div className="mission-image">
            
            <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071" alt="Our Team Mission" />
          </div>
        </div>
      </section>
      
      <section className="about-section team-section">
        <h2>Meet the Team</h2>
        <div className="team-grid">
          <div className="team-member-card">
            <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=1780" alt="Team Member Jane Doe" />
            <h3>Jane Doe</h3>
            <p>CEO & Founder</p>
          </div>
          <div className="team-member-card">
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1887" alt="Team Member John Smith" />
            <h3>John Smith</h3>
            <p>Lead Developer</p>
          </div>
          <div className="team-member-card">
            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1887" alt="Team Member Emily White" />
            <h3>Emily White</h3>
            <p>Head of Product</p>
          </div>
        </div>
      </section>

      <section className="about-section stats-section">
        <h2>Our Impact in Numbers</h2>
        <div className="stats-grid">
          <div className="stat-item">
            <h3>{jobsPosted}+</h3>
            <p>Jobs Posted</p>
          </div>
          <div className="stat-item">
            <h3>{companies}+</h3>
            <p>Companies Trusting Us</p>
          </div>
          <div className="stat-item">
            <h3>{candidates}+</h3>
            <p>Happy Candidates</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
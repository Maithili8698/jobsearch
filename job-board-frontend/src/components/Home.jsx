import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

// We now store the SVG code for each logo directly in our data
const companies = [
  { name: 'Google', logo: <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/><path d="M1 1h22v22H1z" fill="none"/></svg> },
  { name: 'Microsoft', logo: <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M1 1h10v10H1zM13 1h10v10H13zM1 13h10v10H1zM13 13h10v10H13z"/></svg> },
  { name: 'Amazon', logo: <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M22.18 17.51c-1.94 2.39-4.94 3.49-8.19 3.49-4.88 0-8.82-3.88-8.82-8.66 0-4.8 3.94-8.69 8.82-8.69 3.25 0 6.25 1.1 8.19 3.49L19.5 9.12c-1.3-1.58-3.3-2.58-5.5-2.58-3.23 0-5.85 2.6-5.85 5.81s2.62 5.82 5.85 5.82c2.2 0 4.2-1 5.5-2.58l2.68 1.63zM21.54 8.71c-.1-.43-1.03-.5-1.03-.5l-1.06.07c.39-.99 1.14-2.58 1.14-2.58.14-.3.2-.42.04-.5-.16-.07-.46.12-.46.12l-2.43 1.28c-.37-.26-.77-.5-1.2-.69L15.35 1h-2.1l-.85 4.36c-.49.1-.96.26-1.4.45L8.57 4.54s-.3-.2-.46-.12c-.16.08-.1.2.04.5s1.14 2.58 1.14 2.58l-1.06-.07s-.93.07-1.03.5c-.1.43.25.79.25.79l6.21 3.23c.1.05.2.05.3 0l6.21-3.23s.35-.36.25-.79z"/></svg> },
  { name: 'Meta', logo: <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M21.12 12c0-4.22-2.35-8-6.12-8-2.55 0-4.83 1.5-5.88 3.73-.55-1.22-1.74-2.05-3.12-2.05-1.93 0-3.5 1.57-3.5 3.5 0 .28.03.55.09.81-.39.43-.64.96-.64 1.56 0 1.1.9 2 2 2H6c.41 0 .78-.13 1.08-.34.34 1.37 1.1 2.59 2.14 3.5-.83 1.4-2.12 2.62-3.72 3.32C3.12 20.88 1 20.08 1 18.5c0-1.1.9-2 2-2h1.42c.87-.97 1.5-2.13 1.83-3.41.42 0 .83.09 1.25.09 3.33 0 6.13-2.13 7.25-5.06.12.02.24.06.37.06.88 0 1.62-.6 1.83-1.38.1.05.2.08.3.08 1.1 0 2-.9 2-2s-.9-2-2-2z"/></svg> },
  { name: 'Netflix', logo: <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M7.44 23L7.44 1.05h3.33V23H7.44zM16.56 1L16.56 23h3.33V1h-3.33zM1 1h22v2.22H1zM1 20.78h22V23H1zM11.91 11.47L16.32 1h-3.6L7.44 11.47v1.06L12.96 23h3.6l-5.22-10.47v-1.06z"/></svg> },
  { name: 'Apple', logo: <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M19.22 14.28c-.48.98-1.2 1.9-2.15 2.75-.95.82-1.93 1.48-2.94 1.95-.98.47-2.02.7-3.13.7s-2.15-.23-3.13-.7c-1-.47-2-1.13-2.94-1.95-.95-.85-1.67-1.77-2.15-2.75-.48-.98-.72-2.02-.72-3.13s.24-2.15.72-3.13c.48-.98 1.2-1.9 2.15-2.75.95-.82 1.93-1.48 2.94-1.95.98-.47 2.02-.7 3.13-.7s2.15.23 3.13.7c1 .47 2 1.13 2.94 1.95.95.85 1.67 1.77 2.15 2.75.48.98.72 2.02.72-3.13s-.24-2.15-.72-3.13zM15.4 6.13c.47-.53.75-1.18.84-1.93-.82.1-1.63.4-2.42.92-.72.5-1.33 1.15-1.83 1.93-.53.75-.87 1.58-1.02 2.5-.08.43-.13.86-.17 1.3-.02.23-.04.45-.06.68.85.03 1.68-.16 2.5-.58.8-.4 1.5-1 2.1-1.82z"/></svg> },
  { name: 'Adobe', logo: <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M15.1 1H24v17.5L15.1 1zM8.9 1H0v17.5L8.9 1zM12 9.3l-4.5 9.7h3.1l1.4-3.1h3l1.4 3.1h3.1L12 9.3z"/></svg> },
];

// This duplicates the list to create a seamless, infinite loop effect
const allCompanies = [...companies, ...companies];

function Home() {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <header className="hero-section-home">
        <div className="hero-content">
          <h1>Find Your Dream Job Today</h1>
          <p>Discover thousands of job openings from top companies and find the one that's right for you.</p>
          <Link to="/jobs" className="cta-button">
            Browse Jobs
          </Link>
        </div>
      </header>

      {/* How It Works Section */}
      <section className="features-section">
        <h2>How It Works</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🔍</div>
            <h3>Search for a Job</h3>
            <p>Use our powerful search and filtering tools to browse thousands of job openings from top companies.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📄</div>
            <h3>Apply with Ease</h3>
            <p>Submit your application in just a few clicks by uploading your professional resume.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🚀</div>
            <h3>Get Hired</h3>
            <p>Connect directly with hiring managers and take the next big step in your professional career.</p>
          </div>
        </div>
      </section>

      {/* Featured Companies Section */}
      <section className="companies-section">
        <h2>Trusted by Top Companies Worldwide</h2>
        <div className="company-scroller">
          <div className="scroller-track">
            {allCompanies.map((company, index) => (
              <div className="company-logo" key={index}>
                <h3>{company.name}</h3>
                {company.logo}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
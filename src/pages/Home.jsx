import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthContext } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthContext();

  const handleGetStarted = () => {
    if (isAuthenticated) {
      navigate('/lobby');
    } else {
      navigate('/login');
    }
  };

  return (
    <div className="home-page">
      <Sidebar />

      <main className="home-content">
        <header className="home-header">
          <h1 className="home-title">AI DEBATE JUDGE</h1>
        </header>

        <section className="hero-section">
          <div className="hero-text">
            <p>
              Engage in real-time debates with AI-powered analysis and instant
              feedback. Perfect your communication skills, defend your positions,
              and watch AI evaluate your performance.
            </p>
          </div>

          <div className="hero-features">
            <div className="feature">
              <span className="feature-icon">🎤</span>
              <h3>Real-time Audio</h3>
              <p>Crystal-clear mic streaming with WebRTC</p>
            </div>
            <div className="feature">
              <span className="feature-icon">🤖</span>
              <h3>AI Judge</h3>
              <p>Advanced analysis of arguments and rebuttals</p>
            </div>
            <div className="feature">
              <span className="feature-icon">📊</span>
              <h3>Instant Scoring</h3>
              <p>Real-time feedback and performance metrics</p>
            </div>
            <div className="feature">
              <span className="feature-icon">👥</span>
              <h3>Multiplayer</h3>
              <p>Debate with friends in live rooms</p>
            </div>
          </div>
        </section>

        <section className="cta-section">
          <button className="btn btn-primary btn-large" onClick={handleGetStarted}>
            {isAuthenticated ? 'Go to Lobby' : 'Get Started'}
          </button>
          <p className="cta-text">
            {isAuthenticated
              ? 'Ready to debate?'
              : 'Sign in to start debating'}
          </p>
        </section>
      </main>

      <footer className="home-footer">
        <p>&copy; 2025 AI Debate Judge. All rights reserved.</p>
        <div className="footer-links">
          <a href="#privacy">Privacy</a>
          <a href="#terms">Terms</a>
          <a href="#contact">Contact</a>
        </div>
      </footer>
    </div>
  );
};

export default Home;
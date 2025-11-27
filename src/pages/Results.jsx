import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { mockDebateResults } from '../utils/mockData';
import './Results.css';

const Results = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const roomCode = location.state?.roomCode || 'UNKNOWN';
  const [selectedPlayer, setSelectedPlayer] = useState(0);

  const { winner, scores, feedback } = mockDebateResults;
  const selectedScore = scores[selectedPlayer];

  const handlePlayAgain = () => {
    navigate('/lobby');
  };

  const handleGoHome = () => {
    navigate('/');
  };

  return (
    <div className="results-page">
      {/* Header */}
      <header className="results-header">
        <h1>Debate Results</h1>
        <p>Room {roomCode} - Debate Completed!</p>
      </header>

      <main className="results-main">
        {/* Winner Section */}
        <section className="winner-section">
          <div className="trophy">🏆</div>
          <h2 className="winner-text">{winner} Wins!</h2>
          <p className="winner-subtitle">
            Congratulations to all participants for an engaging debate!
          </p>
        </section>

        <div className="results-grid">
          {/* Scores Table */}
          <section className="scores-section">
            <h3>Scores</h3>
            <div className="scores-table">
              <div className="table-header">
                <div className="col-player">Player</div>
                <div className="col-team">Team</div>
                <div className="col-score">Score</div>
              </div>

              {scores.map((score, index) => (
                <div
                  key={index}
                  className={`table-row ${index === selectedPlayer ? 'selected' : ''}`}
                  onClick={() => setSelectedPlayer(index)}
                >
                  <div className="col-player">{score.playerName}</div>
                  <div className="col-team">
                    <span
                      className={`team-badge ${score.team === 'Team A' ? 'team-a' : 'team-b'}`}
                    >
                      {score.team}
                    </span>
                  </div>
                  <div className="col-score">
                    <span className="score-value">{score.totalScore.toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Detailed Metrics */}
          <section className="metrics-section">
            <h3>Detailed Metrics - {selectedScore.playerName}</h3>
            <div className="metrics-grid">
              <div className="metric-card">
                <div className="metric-label">Argument Quality</div>
                <div className="metric-bar">
                  <div
                    className="metric-fill"
                    style={{ width: `${selectedScore.argumentQuality * 10}%` }}
                  ></div>
                </div>
                <div className="metric-value">{selectedScore.argumentQuality.toFixed(1)}/10</div>
              </div>

              <div className="metric-card">
                <div className="metric-label">Rebuttal Strength</div>
                <div className="metric-bar">
                  <div
                    className="metric-fill"
                    style={{ width: `${selectedScore.rebuttal * 10}%` }}
                  ></div>
                </div>
                <div className="metric-value">{selectedScore.rebuttal.toFixed(1)}/10</div>
              </div>

              <div className="metric-card">
                <div className="metric-label">Clarity</div>
                <div className="metric-bar">
                  <div
                    className="metric-fill"
                    style={{ width: `${selectedScore.clarity * 10}%` }}
                  ></div>
                </div>
                <div className="metric-value">{selectedScore.clarity.toFixed(1)}/10</div>
              </div>

              <div className="metric-card">
                <div className="metric-label">Engagement</div>
                <div className="metric-bar">
                  <div
                    className="metric-fill"
                    style={{ width: `${selectedScore.engagement * 10}%` }}
                  ></div>
                </div>
                <div className="metric-value">{selectedScore.engagement.toFixed(1)}/10</div>
              </div>
            </div>
          </section>
        </div>

        {/* AI Feedback */}
        <section className="feedback-section">
          <h3>💡 AI Judge Feedback</h3>
          <div className="feedback-box">
            <p>{feedback}</p>
          </div>
        </section>

        {/* Action Buttons */}
        <section className="actions-section">
          <button className="btn btn-primary btn-large" onClick={handlePlayAgain}>
            🎮 Play Again
          </button>
          <button className="btn btn-secondary btn-large" onClick={handleGoHome}>
            🏠 Go Home
          </button>
        </section>
      </main>

      {/* Footer */}
      <footer className="results-footer">
        <p>Thanks for debating! Your performance data has been saved.</p>
      </footer>
    </div>
  );
};

export default Results;
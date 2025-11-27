import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useWebRTC } from '../hooks/useWebRTC';
import { useWebSocket } from '../hooks/useWebSocket';
import MicButton from '../components/MicButton';
import SpeechIndicator from '../components/SpeechIndicator';
import RoomPlayer from '../components/RoomPlayer';
import { mockPlayers } from '../utils/mockData';
import './DebateRoom.css';

const DebateRoom = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const roomCode = location.state?.roomCode || 'UNKNOWN';

  // Hooks
  const { isMicActive, error: micError, toggleMic, getSoundLevel } = useWebRTC();
  const { isConnected } = useWebSocket('ws://localhost:8080');

  // State
  const [timeLeft, setTimeLeft] = useState(300); 
  const [soundLevel, setSoundLevel] = useState(0);
  const [captions, setCaptions] = useState('');
  const [debateStarted, setDebateStarted] = useState(true);
  const [currentSpeaker, setCurrentSpeaker] = useState(0);
  const players = mockPlayers;

  // Update sound level
  useEffect(() => {
    const interval = setInterval(() => {
      if (isMicActive) {
        setSoundLevel(getSoundLevel());
      }
    }, 100);
    return () => clearInterval(interval);
  }, [isMicActive, getSoundLevel]);

  // Timer countdown
  useEffect(() => {
    if (!debateStarted) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(interval);
  }, [debateStarted]);

  // Simulate captions update
  useEffect(() => {
    if (!isMicActive) {
      setCaptions('');
      return;
    }

    const captionText = [
      'I believe this is an important perspective...',
      'Consider the evidence that...',
      'Furthermore, we must acknowledge...',
      'In conclusion, my argument stands because...',
    ];

    const randomCaption = captionText[Math.floor(Math.random() * captionText.length)];
    setCaptions(randomCaption);
  }, [isMicActive]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handleEndDebate = () => {
    if (window.confirm('End the debate? You cannot continue after this.')) {
      navigate('/results', { state: { roomCode } });
    }
  };

  const handleExitDebate = () => {
    if (isMicActive) toggleMic();
    navigate('/lobby');
  };

  return (
    <div className="debate-room">
      {/* Top Bar - Timer and Connection */}
      <div className="debate-top-bar">
        <div className="room-info">
          <span className="label">Room:</span>
          <span className="code">{roomCode}</span>
        </div>

        <div className="timer-display">
          <span className="timer-icon">⏱️</span>
          <span className={`timer ${timeLeft < 60 ? 'critical' : ''}`}>
            {formatTime(timeLeft)}
          </span>
        </div>

        <div className="connection">
          <span className={`dot ${isConnected ? 'connected' : 'disconnected'}`}></span>
          <span>{isConnected ? 'Connected' : 'Offline'}</span>
        </div>
      </div>

      <main className="debate-main">
        {/* Left - Players */}
        <section className="players-section">
          <h3>Participants</h3>
          <div className="players-grid">
            {players.map((player, index) => (
              <div
                key={player.id}
                className={`player-card ${index === currentSpeaker ? 'active' : ''}`}
              >
                <RoomPlayer
                  name={player.name}
                  team={player.team}
                  status={index === currentSpeaker ? 'speaking' : 'waiting'}
                  avatar={player.avatar}
                />
              </div>
            ))}
          </div>
        </section>

        {/* Center - Controls and Captions */}
        <section className="center-section">
          {/* Mic Control */}
          <div className="mic-section">
            <MicButton
              isMicActive={isMicActive}
              onToggle={toggleMic}
              disabled={false}
            />
            {micError && <p className="error-text">⚠️ {micError}</p>}
          </div>

          {/* Speech Indicator */}
          <div className="speech-section">
            <SpeechIndicator isActive={isMicActive} soundLevel={soundLevel} />
          </div>

          {/* Captions */}
          <div className="captions-section">
            <div className="captions-label">Live Captions</div>
            <div className="captions-box">
              {captions || (
                <span className="placeholder">
                  {isMicActive ? 'Listening...' : 'Unmute to speak'}
                </span>
              )}
            </div>
          </div>
        </section>

        {/* Right - Chat/Events */}
        <section className="events-section">
          <h3>Debate Timeline</h3>
          <div className="events-log">
            <div className="event">
              <span className="event-time">0:00</span>
              <span className="event-text">Debate started</span>
            </div>
            <div className="event">
              <span className="event-time">1:23</span>
              <span className="event-text">Alex joined Team A</span>
            </div>
            <div className="event">
              <span className="event-time">2:15</span>
              <span className="event-text">Sarah started speaking</span>
            </div>
            <div className="event">
              <span className="event-time">3:45</span>
              <span className="event-text">Marcus made a rebuttal</span>
            </div>
          </div>
        </section>
      </main>

      {/* Bottom Controls */}
      <div className="debate-controls">
        <button className="btn btn-secondary" onClick={handleExitDebate}>
          ← Exit Debate
        </button>
        <div className="spacer"></div>
        <button className="btn btn-primary" onClick={handleEndDebate}>
          🏁 End Debate
        </button>
      </div>
    </div>
  );
};

export default DebateRoom;
import React from 'react';
import './MicButton.css';

const MicButton = ({ isMicActive, onToggle, disabled = false }) => {
  return (
    <button
      className={`mic-button ${isMicActive ? 'active' : ''}`}
      onClick={onToggle}
      disabled={disabled}
      aria-label="Toggle microphone"
      title={isMicActive ? 'Mic is ON' : 'Mic is OFF'}
    >
      <span className="mic-icon">
        {isMicActive ? '🎤' : '🔇'}
      </span>
      <span className="mic-text">
        {isMicActive ? 'Mic ON' : 'Mic OFF'}
      </span>
    </button>
  );
};

export default MicButton;
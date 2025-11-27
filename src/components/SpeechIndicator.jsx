// Animated bars showing real-time sound level
import React, { useEffect, useState } from 'react';
import './SpeechIndicator.css';

const SpeechIndicator = ({ soundLevel = 0, isActive = false }) => {
  const [bars, setBars] = useState(Array(12).fill(0));

  useEffect(() => {
    const interval = setInterval(() => {
      const newBars = Array(12)
        .fill(0)
        .map((_, index) => {
          const random = Math.random() * 30;
          const soundResponse = (soundLevel / 100) * 70;
          return Math.min(100, soundResponse + random);
        });
      setBars(newBars);
    }, 100);

    return () => clearInterval(interval);
  }, [soundLevel, isActive]);

  return (
    <div className={`speech-indicator ${isActive ? 'active' : ''}`}>
      <div className="bars-container">
        {bars.map((bar, index) => (
          <div
            key={index}
            className="bar"
            style={{
              height: `${isActive ? bar : 20}%`,
              animationDelay: `${index * 50}ms`,
            }}
          ></div>
        ))}
      </div>
      <p className="indicator-label">
        {isActive ? 'Speaking...' : 'Waiting...'}
      </p>
    </div>
  );
};

export default SpeechIndicator;
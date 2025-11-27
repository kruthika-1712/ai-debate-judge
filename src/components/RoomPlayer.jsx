import React from 'react';
import './RoomPlayer.css';

const RoomPlayer = ({ name, team, status, avatar = '👤' }) => {
  const statusColor = {
    ready: 'green',
    waiting: 'yellow',
    speaking: 'blue',
    offline: 'gray',
  };

  return (
    <div className="room-player">
      <div className="player-avatar">{avatar}</div>
      <div className="player-info">
        <h3 className="player-name">{name}</h3>
        <p className="player-team">{team}</p>
      </div>
      <div className={`player-status status-${statusColor[status] || 'gray'}`}>
        <span className="status-dot"></span>
        <span className="status-text">{status}</span>
      </div>
    </div>
  );
};

export default RoomPlayer;
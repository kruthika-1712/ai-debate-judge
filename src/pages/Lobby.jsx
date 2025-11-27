import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthContext } from '../context/AuthContext';
import { useWebSocket } from '../hooks/useWebSocket';
import RoomPlayer from '../components/RoomPlayer';
import { mockPlayers, roomCodes } from '../utils/mockData';
import './Lobby.css';

const Lobby = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated, loading } = useAuthContext();
  const { isConnected } = useWebSocket('ws://localhost:8080');
  
  const [players, setPlayers] = useState(mockPlayers);
  const [roomCode, setRoomCode] = useState('');
  const [joinInput, setJoinInput] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Redirect if not authenticated
  useEffect(() => {
    if (!loading && !isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, loading, navigate]);

  // Generate new room code
  const handleCreateRoom = () => {
    const newCode = roomCodes[Math.floor(Math.random() * roomCodes.length)];
    setRoomCode(newCode);
    setSuccess(`Room created! Code: ${newCode}`);
    setError('');

    // Reset message
    setTimeout(() => setSuccess(''), 3000);
  };

  // Join room
  const handleJoinRoom = () => {
    if (!joinInput.trim()) {
      setError('Please enter a room code');
      return;
    }

    if (roomCodes.includes(joinInput.toUpperCase())) {
      setSuccess(`Joined room ${joinInput.toUpperCase()}!`);
      setError('');
      setRoomCode(joinInput.toUpperCase());
      setJoinInput('');

      // Simulate joining
      setTimeout(() => {
        navigate('/debate-room', { state: { roomCode: joinInput.toUpperCase() } });
      }, 1500);
    } else {
      setError('Room not found. Check the code and try again.');
      setSuccess('');
    }
  };

  // Start debate with current players
  const handleStartDebate = () => {
    if (!roomCode) {
      setError('Please create or join a room first');
      return;
    }
    navigate('/debate-room', { state: { roomCode } });
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleJoinRoom();
    }
  };

  if (loading) {
    return (
      <div className="lobby-loading">
        <div className="spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="lobby-page">
      {/* Header */}
      <header className="lobby-header">
        <h1>Debate Lobby</h1>
        <p>Welcome, {user?.displayName || 'Debater'}!</p>
      </header>

      <main className="lobby-content">
        {/* Left Panel - Room Management */}
        <section className="room-panel">
          <div className="panel-card">
            <h2>Create Room</h2>
            {roomCode && (
              <div className="room-code-display">
                <p>Current Room</p>
                <div className="code-badge">{roomCode}</div>
              </div>
            )}
            <button className="btn btn-primary" onClick={handleCreateRoom}>
              🔨 Create Room
            </button>
          </div>

          <div className="divider">OR</div>

          <div className="panel-card">
            <h2>Join Room</h2>
            <input
              type="text"
              className="room-input"
              placeholder="Enter room code..."
              value={joinInput}
              onChange={(e) => setJoinInput(e.target.value.toUpperCase())}
              onKeyPress={handleKeyPress}
              maxLength={6}
            />
            <button className="btn btn-secondary" onClick={handleJoinRoom}>
              ✓ Join Room
            </button>
          </div>
        </section>

        {/* Right Panel - Players */}
        <section className="players-panel">
          <div className="panel-header">
            <h2>Players in Room</h2>
            <span className="player-count">{players.length}/4</span>
          </div>

          <div className="players-list">
            {players.map((player) => (
              <RoomPlayer
                key={player.id}
                name={player.name}
                team={player.team}
                status={player.status}
                avatar={player.avatar}
              />
            ))}
          </div>

          <div className="start-section">
            <button
              className="btn btn-primary btn-large"
              onClick={handleStartDebate}
              disabled={!roomCode}
            >
              🎬 Start Debate
            </button>
            <p className="start-info">
              {roomCode
                ? 'All players ready? Start the debate!'
                : 'Create or join a room to start'}
            </p>
          </div>
        </section>
      </main>

      {/* Messages */}
      {error && <div className="message message-error">{error}</div>}
      {success && <div className="message message-success">{success}</div>}

      {/* Connection Status */}
      <div className="connection-status">
        <span className={`status-dot ${isConnected ? 'connected' : 'disconnected'}`}></span>
        <span>{isConnected ? 'Connected' : 'Offline'}</span>
      </div>
    </div>
  );
};

export default Lobby;
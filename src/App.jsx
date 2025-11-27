import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import './styles/global.css';

import Home from './pages/Home';
import Login from './pages/Login';
import Lobby from './pages/Lobby';
import DebateRoom from './pages/DebateRoom';
import Results from './pages/Results';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* Home page - landing */}
          <Route path="/" element={<Home />} />

          {/* Authentication */}
          <Route path="/login" element={<Login />} />

          {/* Debate flow */}
          <Route path="/lobby" element={<Lobby />} />
          <Route path="/debate-room" element={<DebateRoom />} />
          <Route path="/results" element={<Results />} />

          {/* redirect to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
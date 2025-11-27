import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '../utils/firebase';
import { useAuthContext } from '../context/AuthContext';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();
  const { isAuthenticated, loading } = useAuthContext();
  const [error, setError] = React.useState(null);
  const [isLoading, setIsLoading] = React.useState(false);

  useEffect(() => {
    if (isAuthenticated && !loading) {
      navigate('/lobby');
    }
  }, [isAuthenticated, loading, navigate]);

  const handleGoogleSignIn = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const result = await signInWithPopup(auth, googleProvider);
      console.log('User signed in:', result.user);

      navigate('/lobby');
    } catch (err) {
      console.error('Sign-in error:', err);
      setError(err.message || 'Failed to sign in. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-bg">
        <div className="bg-circle bg-circle-1"></div>
        <div className="bg-circle bg-circle-2"></div>
        <div className="bg-circle bg-circle-3"></div>
      </div>

      <div className="login-container">
        <div className="login-card">
          <div className="login-header">
            <h1 className="login-title">AI DEBATE JUDGE</h1>
            <p className="login-subtitle">Sign in to start debating</p>
          </div>

          {error && <div className="error-message">{error}</div>}

          <button
            className="btn-google"
            onClick={handleGoogleSignIn}
            disabled={isLoading}
          >
            <span className="google-icon">🔐</span>
            <span className="google-text">
              {isLoading ? 'Signing in...' : 'Continue with Google'}
            </span>
          </button>

          <p className="login-info">
            Secure sign-in with your Google account. No passwords needed.
          </p>

          <button
            className="btn-back"
            onClick={() => navigate('/')}
            disabled={isLoading}
          >
            ← Back to Home
          </button>
        </div>

        <div className="login-features">
          <h3>Why sign in?</h3>
          <ul>
            <li>💾 Save your debate history</li>
            <li>📊 Track your performance metrics</li>
            <li>🏆 Compete on the leaderboard</li>
            <li>👥 Connect with other debaters</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Login;
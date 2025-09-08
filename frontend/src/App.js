import React, { useState, useEffect, createContext, useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Header from './components/Header';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import TeamLeaderDashboard from './components/TeamLeaderDashboard';
import JudgeDashboard from './components/JudgeDashboard';
import CommitteeDashboard from './components/CommitteeDashboard';
import CutoffAdmin from './components/CutoffAdmin';
import MaintainMyTeam from './components/MaintainMyTeam';
import MyTeamStatus from './components/MyTeamStatus';
import ScoreTeam from './components/ScoreTeam';
import ViewMyTeams from './components/ViewMyTeams';
import CompetitionDashboard from './components/CompetitionDashboard';
import ManageTeams from './components/ManageTeams';
import AssignJudges from './components/AssignJudges';
import './App.css';

// Create Auth Context
const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Configure axios defaults
axios.defaults.baseURL = 'http://localhost:8080/api';

// Main App component wrapper
function AppContent() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      validateToken(token);
    } else {
      setLoading(false);
    }
  }, []);

  const validateToken = async (token) => {
    // Handle mock tokens
    if (token.startsWith('mock-jwt-token-')) {
      // For mock tokens, we'll skip validation and let the user re-login
      localStorage.removeItem('token');
      delete axios.defaults.headers.common['Authorization'];
      setLoading(false);
      return;
    }

    try {
      const response = await axios.get('/auth/validate', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUser(response.data);
    } catch (error) {
      console.error('Token validation failed:', error);
      localStorage.removeItem('token');
      delete axios.defaults.headers.common['Authorization'];
    } finally {
      setLoading(false);
    }
  };

  const login = async (username, password) => {
    // Mock users for development
    const mockUsers = {
      'admin': { userId: 1, username: 'admin', fullName: 'Admin User', role: 'COMMITTEE_MEMBER', password: 'admin123' },
      'judge1': { userId: 2, username: 'judge1', fullName: 'Judge Smith', role: 'JUDGE', password: 'judge123' },
      'team1': { userId: 3, username: 'team1', fullName: 'Team Leader', role: 'TEAM_LEADER', password: 'team123' }
    };

    const mockUser = mockUsers[username];
    if (mockUser && mockUser.password === password) {
      const token = 'mock-jwt-token-' + Date.now();
      localStorage.setItem('token', token);
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      
      setUser({ 
        userId: mockUser.userId, 
        username: mockUser.username, 
        fullName: mockUser.fullName, 
        role: mockUser.role, 
        token 
      });
      return { success: true };
    }

    // Fallback to API call if mock user not found
    try {
      const response = await axios.post('/auth/login', { username, password });
      const { token, userId, fullName, role } = response.data;
      
      localStorage.setItem('token', token);
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      
      setUser({ userId, username, fullName, role, token });
      return { success: true };
    } catch (error) {
      console.error('Login failed:', error);
      return { 
        success: false, 
        message: 'Invalid username or password' 
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    delete axios.defaults.headers.common['Authorization'];
    setUser(null);
    navigate('/login');
  };

  const authValue = {
    user,
    login,
    logout,
    isAuthenticated: !!user
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner">Loading...</div>
      </div>
    );
  }

  return (
    <AuthContext.Provider value={authValue}>
      <div className="App">
        {user && <Header />}
        <Routes>
          <Route 
            path="/login" 
            element={!user ? <Login /> : <Navigate to="/dashboard" />} 
          />
          <Route 
            path="/" 
            element={<Navigate to={user ? "/dashboard" : "/login"} />} 
          />
        </Routes>
        {user && (
          <main className="main-content">
            <Routes>
            <Route 
              path="/dashboard" 
              element={user ? <Dashboard /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/team-leader" 
              element={
                user && user.role === 'TEAM_LEADER' ? 
                <TeamLeaderDashboard /> : 
                <Navigate to="/dashboard" />
              } 
            />
            <Route 
              path="/judge" 
              element={
                user && user.role === 'JUDGE' ? 
                <JudgeDashboard /> : 
                <Navigate to="/dashboard" />
              } 
            />
            <Route 
              path="/committee" 
              element={
                user && user.role === 'COMMITTEE_MEMBER' ? 
                <CommitteeDashboard /> : 
                <Navigate to="/dashboard" />
              } 
            />
            <Route 
              path="/cutoff-admin" 
              element={
                user && user.role === 'COMMITTEE_MEMBER' ? 
                <CutoffAdmin /> : 
                <Navigate to="/dashboard" />
              } 
            />
            <Route 
              path="/maintain-my-team" 
              element={
                user && user.role === 'TEAM_LEADER' ? 
                <MaintainMyTeam /> : 
                <Navigate to="/dashboard" />
              } 
            />
            <Route 
              path="/my-team-status" 
              element={
                user && user.role === 'TEAM_LEADER' ? 
                <MyTeamStatus /> : 
                <Navigate to="/dashboard" />
              } 
            />
            <Route 
              path="/score-team" 
              element={
                user && user.role === 'JUDGE' ? 
                <ScoreTeam /> : 
                <Navigate to="/dashboard" />
              } 
            />
            <Route 
              path="/view-my-teams" 
              element={
                user && user.role === 'JUDGE' ? 
                <ViewMyTeams /> : 
                <Navigate to="/dashboard" />
              } 
            />
            <Route 
              path="/competition-dashboard" 
              element={
                user && user.role === 'COMMITTEE_MEMBER' ? 
                <CompetitionDashboard /> : 
                <Navigate to="/dashboard" />
              } 
            />
            <Route 
              path="/manage-teams" 
              element={
                user && user.role === 'COMMITTEE_MEMBER' ? 
                <ManageTeams /> : 
                <Navigate to="/dashboard" />
              } 
            />
            <Route 
              path="/assign-judges" 
              element={
                user && user.role === 'COMMITTEE_MEMBER' ? 
                <AssignJudges /> : 
                <Navigate to="/dashboard" />
              } 
            />
            </Routes>
          </main>
        )}
      </div>
    </AuthContext.Provider>
  );
}

// Main App component that wraps AppContent with Router
function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
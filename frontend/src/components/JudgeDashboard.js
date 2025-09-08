import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../App';
import Header from './Header';

const JudgeDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleScoreTeam = () => {
    navigate('/score-team');
  };

  const handleViewMyTeams = () => {
    navigate('/view-my-teams');
  };

  return (
    <div className="App">
      <Header />
      <main className="main-content">
        <div className="dashboard-container">
          <h1 className="dashboard-title">
            Welcome, Judge {user?.fullName}! ⚖️
          </h1>
          <p style={{ textAlign: 'center', color: '#666', marginBottom: '30px', fontSize: '18px' }}>
            Evaluate teams and manage your judging assignments
          </p>
          
          <div className="dashboard-cards">
            <div className="dashboard-card" onClick={handleScoreTeam}>
              <div className="card-icon">⭐</div>
              <h3>Score Team</h3>
              <p>
                Evaluate and score assigned teams based on judging criteria including 
                innovation, technical implementation, presentation, business viability, and user experience.
              </p>
            </div>
            
            <div className="dashboard-card" onClick={handleViewMyTeams}>
              <div className="card-icon">👁️</div>
              <h3>View My Teams</h3>
              <p>
                See all teams assigned to you for judging, track your scoring progress, 
                review team submissions, and manage your judging workload.
              </p>
            </div>
          </div>
          
          <div style={{ marginTop: '40px', textAlign: 'center', color: '#888' }}>
            <p>Remember to evaluate teams fairly and provide constructive feedback.</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default JudgeDashboard;
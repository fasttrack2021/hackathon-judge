import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../App';
import Header from './Header';

const TeamLeaderDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleMyTeamStatus = () => {
    navigate('/my-team-status');
  };

  const handleMaintainTeam = () => {
    navigate('/maintain-my-team');
  };

  return (
    <div className="App">
      <Header />
      <main className="main-content">
        <div className="dashboard-container">
          <h1 className="dashboard-title">
            Welcome, {user?.fullName}! 👋
          </h1>
          <p style={{ textAlign: 'center', color: '#666', marginBottom: '30px', fontSize: '18px' }}>
            Manage your team and track your competition progress
          </p>
          
          <div className="dashboard-cards">
            <div className="dashboard-card" onClick={handleMyTeamStatus}>
              <div className="card-icon">📊</div>
              <h3>My Team Status</h3>
              <p>
                View your team's current status, submission details, scoring progress, 
                and overall competition standing. Track deadlines and important updates.
              </p>
            </div>
            
            <div className="dashboard-card" onClick={handleMaintainTeam}>
              <div className="card-icon">👥</div>
              <h3>Maintain My Team</h3>
              <p>
                Update team information, manage team members, edit project details, 
                upload submissions, and maintain your team's profile and documentation.
              </p>
            </div>
          </div>
          
          <div style={{ marginTop: '40px', textAlign: 'center', color: '#888' }}>
            <p>Need help? Contact the competition organizers for support.</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default TeamLeaderDashboard;
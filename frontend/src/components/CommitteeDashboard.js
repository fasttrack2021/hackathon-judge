import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../App';
import Header from './Header';

const CommitteeDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleCompetitionDashboard = () => {
    navigate('/competition-dashboard');
  };

  const handleManageTeams = () => {
    navigate('/manage-teams');
  };

  const handleAssignJudges = () => {
    navigate('/assign-judges');
  };

  const handleCutoffAdmin = () => {
    navigate('/cutoff-admin');
  };

  return (
    <div className="App">
      <Header />
      <main className="main-content">
        <div className="dashboard-container">
          <h1 className="dashboard-title">
            Welcome, {user?.fullName}! 🏆
          </h1>
          <p style={{ textAlign: 'center', color: '#666', marginBottom: '30px', fontSize: '18px' }}>
            Manage the entire competition and oversee all activities
          </p>
          
          <div className="dashboard-cards">
            <div className="dashboard-card" onClick={handleCompetitionDashboard}>
              <div className="card-icon">🏆</div>
              <h3>Competition Dashboard</h3>
              <p>
                Overview of the entire competition including statistics, progress tracking, 
                team registrations, submission status, and overall competition health metrics.
              </p>
            </div>
            
            <div className="dashboard-card" onClick={handleManageTeams}>
              <div className="card-icon">🔧</div>
              <h3>Manage Teams</h3>
              <p>
                View, edit, and manage all registered teams, their submissions, 
                team member details, project information, and team status updates.
              </p>
            </div>
            
            <div className="dashboard-card" onClick={handleAssignJudges}>
              <div className="card-icon">⚖️</div>
              <h3>Assign Judges</h3>
              <p>
                Assign judges to teams, manage judging assignments, balance workloads, 
                and ensure fair distribution of evaluation responsibilities.
              </p>
            </div>
            
            <div className="dashboard-card" onClick={handleCutoffAdmin}>
              <div className="card-icon">📈</div>
              <h3>Cutoff Admin</h3>
              <p>
                Manage scoring cutoffs, finalist selection criteria, competition results, 
                and configure scoring thresholds for different competition phases.
              </p>
            </div>
          </div>
          
          <div style={{ marginTop: '40px', textAlign: 'center', color: '#888' }}>
            <p>You have full administrative control over the competition. Use these tools responsibly.</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CommitteeDashboard;
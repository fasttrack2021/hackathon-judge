import React, { useState, useEffect } from 'react';
import { useAuth } from '../App';
import Breadcrumb from './Breadcrumb';
import './MyTeamStatus.css';

const MyTeamStatus = () => {
  const { user } = useAuth();
  const [teamData, setTeamData] = useState({
    teamId: 'T001',
    teamName: 'Innovation Squad',
    matchTheme: 'AI & Machine Learning',
    status: 'Ready for Match',
    teamLead: 'John Doe',
    totalScore: 87.5,
    bonusScore: 5.0,
    sectionScores: [
      {
        sectionName: 'Technical Innovation',
        sectionWeight: 0.4,
        sectionDescription: 'Evaluation of technical complexity and innovation',
        grade: 4,
        gradeDescription: 'Significant - Solution demonstrates strong technical innovation',
        sectionScore: 32.0
      },
      {
        sectionName: 'Business Impact',
        sectionWeight: 0.3,
        sectionDescription: 'Assessment of potential business value and market impact',
        grade: 5,
        gradeDescription: 'Exceptional - Outstanding business potential and market fit',
        sectionScore: 30.0
      },
      {
        sectionName: 'Presentation Quality',
        sectionWeight: 0.2,
        sectionDescription: 'Quality of presentation and communication',
        grade: 3,
        gradeDescription: 'High - Clear and well-structured presentation',
        sectionScore: 12.0
      },
      {
        sectionName: 'Team Collaboration',
        sectionWeight: 0.1,
        sectionDescription: 'Evidence of effective teamwork and collaboration',
        grade: 4,
        gradeDescription: 'Significant - Strong evidence of collaborative work',
        sectionScore: 8.5
      }
    ]
  });
  const [loading, setLoading] = useState(false);

  const breadcrumbItems = [
    { label: 'Home', path: '/dashboard' },
    { label: 'My Team Status', path: '/my-team-status' }
  ];

  useEffect(() => {
    // TODO: Load team status data from backend
    loadTeamStatus();
  }, []);

  const loadTeamStatus = async () => {
    setLoading(true);
    try {
      // TODO: Replace with actual API call
      // const response = await axios.get(`/api/teams/my-team/status`);
      // setTeamData(response.data);
      console.log('Loading team status...');
    } catch (error) {
      console.error('Failed to load team status:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Ready for Match': return '#f39c12';
      case 'Checked In': return '#3498db';
      case 'Score Published': return '#9b59b6';
      case 'Finalized': return '#27ae60';
      default: return '#95a5a6';
    }
  };

  const getGradeColor = (grade) => {
    switch (grade) {
      case 1: return '#e74c3c';
      case 2: return '#f39c12';
      case 3: return '#f1c40f';
      case 4: return '#3498db';
      case 5: return '#27ae60';
      default: return '#95a5a6';
    }
  };

  const getGradeName = (grade) => {
    switch (grade) {
      case 1: return 'Low';
      case 2: return 'Medium';
      case 3: return 'High';
      case 4: return 'Significant';
      case 5: return 'Exceptional';
      default: return 'N/A';
    }
  };

  const calculateTotalSectionScore = () => {
    return teamData.sectionScores.reduce((total, section) => total + section.sectionScore, 0);
  };

  const handleCheckIn = async () => {
    try {
      // TODO: Replace with actual API call
      // const response = await axios.put(`/api/teams/my-team/check-in`);
      setTeamData(prev => ({ ...prev, status: 'Checked In' }));
      console.log('Team checked in successfully');
    } catch (error) {
      console.error('Failed to check in team:', error);
    }
  };

  if (loading) {
    return (
      <div className="my-team-status-container">
        <Breadcrumb items={breadcrumbItems} />
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading team status...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="my-team-status-container">
      <Breadcrumb items={breadcrumbItems} />
      
      <div className="page-header">
        <h1>📊 My Team Status</h1>
        <p>View your team's competition progress and scoring details</p>
      </div>

      {/* Team Information Card */}
      <div className="team-info-card">
        <h2>Team Information</h2>
        <div className="team-info-grid">
          <div className="info-item">
            <label>Team ID:</label>
            <span className="team-id">{teamData.teamId}</span>
          </div>
          <div className="info-item">
            <label>Team Name:</label>
            <span className="team-name">{teamData.teamName}</span>
          </div>
          <div className="info-item">
            <label>Match Theme:</label>
            <span className="match-theme">{teamData.matchTheme}</span>
          </div>
          <div className="info-item">
            <label>Team Lead:</label>
            <span className="team-lead">{teamData.teamLead}</span>
          </div>
          <div className="info-item">
            <label>Status:</label>
            <div className="status-container">
              <span 
                className="status-badge"
                style={{ backgroundColor: getStatusColor(teamData.status) }}
              >
                {teamData.status}
              </span>
              {teamData.status === 'Ready for Match' && (
                <button 
                  className="check-in-button"
                  onClick={handleCheckIn}
                  title="Click to check in your team"
                >
                  Check In
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Score Summary Card */}
      {teamData.status === 'Score Published' || teamData.status === 'Finalized' ? (
        <div className="score-summary-card">
          <h2>Score Summary</h2>
          <div className="score-overview">
            <div className="total-score">
              <div className="score-value">{teamData.totalScore}</div>
              <div className="score-label">Total Score</div>
            </div>
            <div className="score-breakdown">
              <div className="breakdown-item">
                <span className="breakdown-label">Section Scores:</span>
                <span className="breakdown-value">{calculateTotalSectionScore().toFixed(1)}</span>
              </div>
              <div className="breakdown-item">
                <span className="breakdown-label">Bonus Score:</span>
                <span className="breakdown-value">+{teamData.bonusScore}</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="no-score-card">
          <div className="no-score-content">
            <div className="no-score-icon">⏳</div>
            <h3>Scores Not Yet Published</h3>
            <p>Your team scores will be displayed here once the judges have completed their evaluation and published the results.</p>
          </div>
        </div>
      )}

      {/* Section Scores Card */}
      {(teamData.status === 'Score Published' || teamData.status === 'Finalized') && (
        <div className="section-scores-card">
          <h2>Section Scores</h2>
          <div className="sections-grid">
            {teamData.sectionScores.map((section, index) => (
              <div key={index} className="section-item">
                <div className="section-header">
                  <h3>{section.sectionName}</h3>
                  <div className="section-weight">Weight: {(section.sectionWeight * 100)}%</div>
                </div>
                <p className="section-description">{section.sectionDescription}</p>
                
                <div className="section-scoring">
                  <div className="grade-info">
                    <span 
                      className="grade-badge"
                      style={{ backgroundColor: getGradeColor(section.grade) }}
                    >
                      {section.grade} - {getGradeName(section.grade)}
                    </span>
                    <div className="grade-description">{section.gradeDescription}</div>
                  </div>
                  
                  <div className="section-score">
                    <span className="score-value">{section.sectionScore}</span>
                    <span className="score-label">points</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Score Calculation Info */}
      {(teamData.status === 'Score Published' || teamData.status === 'Finalized') && (
        <div className="calculation-info-card">
          <h3>📋 Score Calculation</h3>
          <div className="calculation-details">
            <p><strong>Section Score Formula:</strong> (Total Possible Score × Section Weight) × (Grade / 5)</p>
            <p><strong>Total Score Formula:</strong> Sum of all Section Scores + Bonus Score</p>
            <div className="calculation-example">
              <h4>Example for {teamData.sectionScores[0]?.sectionName}:</h4>
              <p>
                Section Score = (100 × {teamData.sectionScores[0]?.sectionWeight}) × ({teamData.sectionScores[0]?.grade} / 5) = {teamData.sectionScores[0]?.sectionScore} points
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyTeamStatus;
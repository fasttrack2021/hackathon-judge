import React, { useState, useEffect } from 'react';
import { useAuth } from '../App';
import Breadcrumb from './Breadcrumb';
import './MaintainMyTeam.css';

const MaintainMyTeam = () => {
  const { user } = useAuth();
  const [teamData, setTeamData] = useState({
    teamId: 'T001',
    teamName: 'Innovation Squad',
    matchTheme: 'AI & Machine Learning',
    meetingUrl: 'https://zoom.us/j/123456789',
    meetingCode: '123456789',
    status: 'Ready for Match',
    slogan: 'Innovating the future with AI'
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  const breadcrumbItems = [
    { label: 'Home', path: '/dashboard' },
    { label: 'Maintain My Team', path: '/maintain-my-team' }
  ];

  const statusOptions = [
    'Ready for Match',
    'Checked In',
    'Score Published',
    'Finalized'
  ];

  useEffect(() => {
    // TODO: Load team data from backend
    loadTeamData();
  }, []);

  const loadTeamData = async () => {
    try {
      // TODO: Replace with actual API call
      // const response = await axios.get(`/api/teams/my-team`);
      // setTeamData(response.data);
      console.log('Loading team data...');
    } catch (error) {
      console.error('Failed to load team data:', error);
    }
  };

  const handleInputChange = (field, value) => {
    setTeamData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = async () => {
    setLoading(true);
    setMessage('');
    
    try {
      // TODO: Replace with actual API call
      // await axios.put(`/api/teams/${teamData.teamId}`, teamData);
      console.log('Saving team data:', teamData);
      setMessage('Team information updated successfully!');
      setIsEditing(false);
      
      // Clear message after 3 seconds
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      console.error('Failed to save team data:', error);
      setMessage('Failed to update team information. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    // Reset to original data
    loadTeamData();
  };

  const handleCheckIn = async () => {
    if (teamData.status === 'Ready for Match') {
      setLoading(true);
      try {
        // TODO: Replace with actual API call
        // await axios.put(`/api/teams/${teamData.teamId}/check-in`);
        console.log('Checking in team...');
        setTeamData(prev => ({ ...prev, status: 'Checked In' }));
        setMessage('Team checked in successfully!');
        setTimeout(() => setMessage(''), 3000);
      } catch (error) {
        console.error('Failed to check in:', error);
        setMessage('Failed to check in. Please try again.');
      } finally {
        setLoading(false);
      }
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

  return (
    <div className="maintain-team-container">
      <Breadcrumb items={breadcrumbItems} />
      
      <div className="page-header">
        <h1>🛠️ Maintain My Team</h1>
        <p>Manage your team information and settings</p>
      </div>

      <div className="team-info-card">
        <div className="card-header">
          <h2>Team Information</h2>
          {!isEditing && (
            <button 
              className="edit-button"
              onClick={() => setIsEditing(true)}
            >
              ✏️ Edit
            </button>
          )}
        </div>

        <div className="team-details">
          <div className="detail-row">
            <label>Team ID:</label>
            <span className="team-id">{teamData.teamId}</span>
          </div>

          <div className="detail-row">
            <label>Team Name:</label>
            <span className="team-name">{teamData.teamName}</span>
          </div>

          <div className="detail-row">
            <label>Match Theme:</label>
            <span className="match-theme">{teamData.matchTheme}</span>
          </div>

          <div className="detail-row">
            <label>Meeting URL:</label>
            {isEditing ? (
              <input
                type="url"
                value={teamData.meetingUrl}
                onChange={(e) => handleInputChange('meetingUrl', e.target.value)}
                className="edit-input"
                placeholder="Enter meeting URL (Zoom, Teams, etc.)"
              />
            ) : (
              <a 
                href={teamData.meetingUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="meeting-link"
              >
                {teamData.meetingUrl}
              </a>
            )}
          </div>

          <div className="detail-row">
            <label>Meeting Code:</label>
            {isEditing ? (
              <input
                type="text"
                value={teamData.meetingCode}
                onChange={(e) => handleInputChange('meetingCode', e.target.value)}
                className="edit-input"
                placeholder="Enter meeting code"
              />
            ) : (
              <span className="meeting-code">{teamData.meetingCode}</span>
            )}
          </div>

          <div className="detail-row">
            <label>Team Status:</label>
            <div className="status-section">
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
                  disabled={loading}
                >
                  ✅ Check In
                </button>
              )}
            </div>
          </div>

          <div className="detail-row">
            <label>Team Slogan:</label>
            {isEditing ? (
              <textarea
                value={teamData.slogan}
                onChange={(e) => handleInputChange('slogan', e.target.value)}
                className="edit-textarea"
                placeholder="Enter your team slogan"
                rows="2"
              />
            ) : (
              <span className="team-slogan">{teamData.slogan}</span>
            )}
          </div>
        </div>

        {isEditing && (
          <div className="actions-section">
            <button 
              className="save-button"
              onClick={handleSave}
              disabled={loading}
            >
              {loading ? 'Saving...' : '💾 Save Changes'}
            </button>
            <button 
              className="cancel-button"
              onClick={handleCancel}
              disabled={loading}
            >
              ❌ Cancel
            </button>
          </div>
        )}

        {message && (
          <div className={`message ${message.includes('Failed') ? 'error' : 'success'}`}>
            {message}
          </div>
        )}
      </div>

      <div className="info-card">
        <h3>📋 Team Management Guidelines</h3>
        <ul>
          <li><strong>Meeting URL:</strong> Provide a valid Zoom, Teams, or other meeting platform link for judges to join your presentation.</li>
          <li><strong>Meeting Code:</strong> Include the meeting ID or passcode required to join the meeting.</li>
          <li><strong>Status Updates:</strong> You can only change status from "Ready for Match" to "Checked In". Other status changes are managed by administrators.</li>
          <li><strong>Team Slogan:</strong> Keep it professional and representative of your team's mission and values.</li>
        </ul>
      </div>
    </div>
  );
};

export default MaintainMyTeam;
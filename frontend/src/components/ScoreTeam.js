import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Breadcrumb from './Breadcrumb';
import './ScoreTeam.css';

const ScoreTeam = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [user] = useState(() => JSON.parse(localStorage.getItem('user') || '{}'));
  
  // State management
  const [selectedTeamId, setSelectedTeamId] = useState('');
  const [assignedTeams, setAssignedTeams] = useState([]);
  const [sections, setSections] = useState([]);
  const [sectionScores, setSectionScores] = useState({});
  const [bonusScore, setBonusScore] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const [teamStatus, setTeamStatus] = useState(''); // Track current team status

  // Grade options with descriptions
  const gradeOptions = [
    { value: 1, label: 'Low', description: 'Solution is less than 20% functional' },
    { value: 2, label: 'Medium', description: 'Solution is between 20% and 50% functional' },
    { value: 3, label: 'High', description: 'Solution is between 50% and 80% functional' },
    { value: 4, label: 'Significant', description: 'Solution is between 80% and 95% functional' },
    { value: 5, label: 'Exceptional', description: 'Solution is fully functional with excellent implementation' }
  ];

  // Breadcrumb items
  const breadcrumbItems = [
    { label: 'Home', path: '/dashboard' },
    { label: 'Score Team', path: '/score-team' }
  ];

  useEffect(() => {
    loadInitialData();
    
    // Check if team ID is passed from View My Teams page
    const searchParams = new URLSearchParams(location.search);
    const teamId = searchParams.get('teamId');
    if (teamId) {
      setSelectedTeamId(teamId);
    }
  }, [location]);

  useEffect(() => {
    if (selectedTeamId) {
      loadTeamScore();
    }
  }, [selectedTeamId]);

  const loadInitialData = async () => {
    try {
      setLoading(true);
      
      // TODO: Replace with actual API calls
      // Load assigned teams
      const teamsResponse = [
        { id: 'T001', name: 'Innovation Squad', theme: 'AI & Machine Learning', status: 'Checked In' },
        { id: 'T002', name: 'Code Warriors', theme: 'Web Development', status: 'Score Published' },
        { id: 'T003', name: 'Data Wizards', theme: 'Data Analytics', status: 'Ready for Match' }
      ];
      setAssignedTeams(teamsResponse);
      
      // Load scoring sections
      const sectionsResponse = [
        {
          section_name: 'Technical Implementation',
          section_weight: 0.4,
          section_description: 'Quality of code, architecture, and technical execution',
          grade_1_description: 'Poor technical implementation with major issues',
          grade_2_description: 'Basic implementation with some technical problems',
          grade_3_description: 'Good technical implementation with minor issues',
          grade_4_description: 'Strong technical implementation with best practices',
          grade_5_description: 'Exceptional technical implementation, industry-standard'
        },
        {
          section_name: 'Innovation & Creativity',
          section_weight: 0.3,
          section_description: 'Originality of idea and creative problem-solving approach',
          grade_1_description: 'Limited creativity, common approach',
          grade_2_description: 'Some creative elements, mostly standard approach',
          grade_3_description: 'Good balance of creativity and practicality',
          grade_4_description: 'Highly creative with innovative solutions',
          grade_5_description: 'Groundbreaking creativity and innovation'
        },
        {
          section_name: 'Presentation & Demo',
          section_weight: 0.3,
          section_description: 'Quality of presentation and demonstration of the solution',
          grade_1_description: 'Poor presentation, unclear demonstration',
          grade_2_description: 'Basic presentation with some clarity issues',
          grade_3_description: 'Clear presentation and good demonstration',
          grade_4_description: 'Excellent presentation with engaging demonstration',
          grade_5_description: 'Outstanding presentation, compelling and professional'
        }
      ];
      setSections(sectionsResponse);
      
    } catch (error) {
      console.error('Error loading initial data:', error);
      setMessage('Failed to load data. Please try again.');
      setMessageType('error');
    } finally {
      setLoading(false);
    }
  };

  const loadTeamScore = async () => {
    if (!selectedTeamId) return;
    
    try {
      // TODO: Replace with actual API call to load existing scores
      // const response = await fetch(`/api/scores/team/${selectedTeamId}`);
      // const scoreData = await response.json();
      
      // Mock existing score data
      const existingScores = {
        'Technical Implementation': 4,
        'Innovation & Creativity': 3,
        'Presentation & Demo': 5
      };
      
      setSectionScores(existingScores);
      setBonusScore('5'); // Mock bonus score
      
    } catch (error) {
      console.error('Error loading team score:', error);
    }
  };

  const handleTeamChange = (teamId) => {
    setSelectedTeamId(teamId);
    // Clear previous scores when changing teams
    setSectionScores({});
    setBonusScore('');
    setMessage('');
    
    // Set team status
    const selectedTeam = assignedTeams.find(team => team.id === teamId);
    if (selectedTeam) {
      setTeamStatus(selectedTeam.status);
    }
  };

  const handleSectionScoreChange = (sectionName, grade) => {
    setSectionScores(prev => ({
      ...prev,
      [sectionName]: parseInt(grade)
    }));
  };

  const calculateTotalScore = () => {
    let totalSectionScore = 0;
    
    sections.forEach(section => {
      const grade = sectionScores[section.section_name] || 0;
      const sectionScore = (100 * section.section_weight) * (grade / 5);
      totalSectionScore += sectionScore;
    });
    
    const bonus = parseFloat(bonusScore) || 0;
    return totalSectionScore + bonus;
  };

  const handleSave = async () => {
    if (!selectedTeamId) {
      setMessage('Please select a team first.');
      setMessageType('error');
      return;
    }
    
    try {
      setSaving(true);
      
      const scoreData = {
        teamId: selectedTeamId,
        judgeId: user.id,
        sectionScores,
        bonusScore: parseFloat(bonusScore) || 0,
        totalScore: calculateTotalScore(),
        status: 'draft' // Save as draft
      };
      
      // TODO: Replace with actual API call
      // await fetch('/api/scores/save', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(scoreData)
      // });
      
      console.log('Saving score data:', scoreData);
      
      setMessage('Scores saved successfully!');
      setMessageType('success');
      
    } catch (error) {
      console.error('Error saving scores:', error);
      setMessage('Failed to save scores. Please try again.');
      setMessageType('error');
    } finally {
      setSaving(false);
    }
  };

  const handlePublish = async () => {
    if (!selectedTeamId) {
      setMessage('Please select a team first.');
      setMessageType('error');
      return;
    }
    
    // Check if team is in correct status
    if (teamStatus !== 'Checked In') {
      setMessage('Team must be "Checked In" to publish scores.');
      setMessageType('error');
      return;
    }
    
    // Validate all sections are scored
    const missingSections = sections.filter(section => !sectionScores[section.section_name]);
    if (missingSections.length > 0) {
      setMessage(`Please score all sections: ${missingSections.map(s => s.section_name).join(', ')}`);
      setMessageType('error');
      return;
    }
    
    try {
      setSaving(true);
      
      const scoreData = {
        teamId: selectedTeamId,
        judgeId: user.id,
        sectionScores,
        bonusScore: parseFloat(bonusScore) || 0,
        totalScore: calculateTotalScore(),
        status: 'published' // Publish to team
      };
      
      // TODO: Replace with actual API call
      // await fetch('/api/scores/publish', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(scoreData)
      // });
      
      console.log('Publishing score data:', scoreData);
      
      // Update team status to 'Score Published'
      setTeamStatus('Score Published');
      
      // Update the team in assignedTeams array
      setAssignedTeams(prev => prev.map(team => 
        team.id === selectedTeamId 
          ? { ...team, status: 'Score Published' }
          : team
      ));
      
      setMessage('Scores published successfully! Team can now view their scores.');
      setMessageType('success');
      
    } catch (error) {
      console.error('Error publishing scores:', error);
      setMessage('Failed to publish scores. Please try again.');
      setMessageType('error');
    } finally {
      setSaving(false);
    }
  };

  const handleFinalize = async () => {
    if (!selectedTeamId) {
      setMessage('Please select a team first.');
      setMessageType('error');
      return;
    }
    
    // Check if team is in correct status
    if (teamStatus !== 'Score Published') {
      setMessage('Team scores must be published before finalizing.');
      setMessageType('error');
      return;
    }
    
    try {
      setSaving(true);
      
      const finalizeData = {
        teamId: selectedTeamId,
        judgeId: user.id,
        action: 'finalize'
      };
      
      // TODO: Replace with actual API call
      // await fetch('/api/scores/finalize', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(finalizeData)
      // });
      
      console.log('Finalizing scores:', finalizeData);
      
      // Update team status to 'Finalized'
      setTeamStatus('Finalized');
      
      // Update the team in assignedTeams array
      setAssignedTeams(prev => prev.map(team => 
        team.id === selectedTeamId 
          ? { ...team, status: 'Finalized' }
          : team
      ));
      
      setMessage('Scores finalized successfully! Scores are now locked and cannot be modified.');
      setMessageType('success');
      
    } catch (error) {
      console.error('Error finalizing scores:', error);
      setMessage('Failed to finalize scores. Please try again.');
      setMessageType('error');
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    navigate('/dashboard');
  };

  if (loading) {
    return (
      <div className="score-team-container">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading scoring data...</p>
        </div>
      </div>
    );
  }

  const selectedTeam = assignedTeams.find(team => team.id === selectedTeamId);

  return (
    <div className="score-team-container">
      <Breadcrumb items={breadcrumbItems} />
      
      <div className="page-header">
        <h1>Score Team</h1>
        <p>Evaluate team performance across different sections</p>
      </div>

      {message && (
        <div className={`message ${messageType}`}>
          {message}
        </div>
      )}

      {/* Team Selection */}
      <div className="team-selection-card">
        <h2>Select Team</h2>
        <div className="team-selector">
          <select 
            value={selectedTeamId} 
            onChange={(e) => handleTeamChange(e.target.value)}
            className="team-dropdown"
          >
            <option value="">Choose a team to score...</option>
            {assignedTeams.map(team => (
              <option key={team.id} value={team.id}>
                {team.id} - {team.name} ({team.theme})
              </option>
            ))}
          </select>
        </div>
        
        {selectedTeam && (
          <div className="selected-team-info">
            <div className="team-details">
              <span className="team-id">{selectedTeam.id}</span>
              <span className="team-name">{selectedTeam.name}</span>
              <span className="team-theme">{selectedTeam.theme}</span>
              <span className={`team-status status-${teamStatus.toLowerCase().replace(' ', '-')}`}>
                {teamStatus}
              </span>
            </div>
          </div>
        )}
      </div>

      {selectedTeamId && (
        <>
          {/* Section Scoring */}
          <div className="section-scoring-card">
            <h2>Section Scores</h2>
            <div className="sections-grid">
              {sections.map((section, index) => (
                <div key={index} className="section-scoring-item">
                  <div className="section-header">
                    <h3>{section.section_name}</h3>
                    <span className="section-weight">Weight: {(section.section_weight * 100).toFixed(0)}%</span>
                  </div>
                  <p className="section-description">{section.section_description}</p>
                  
                  <div className="grade-selector">
                    <label>Grade:</label>
                    <select 
                      value={sectionScores[section.section_name] || ''}
                      onChange={(e) => handleSectionScoreChange(section.section_name, e.target.value)}
                      className="grade-dropdown"
                      disabled={teamStatus === 'Finalized'}
                    >
                      <option value="">Select grade...</option>
                      {gradeOptions.map(grade => (
                        <option key={grade.value} value={grade.value}>
                          {grade.value} - {grade.label} ({grade.description})
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  {sectionScores[section.section_name] && (
                    <div className="section-score-preview">
                      <span className="score-calculation">
                        Score: {((100 * section.section_weight) * (sectionScores[section.section_name] / 5)).toFixed(1)} points
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Bonus Score */}
          <div className="bonus-score-card">
            <h2>Bonus Score</h2>
            <p>Additional points for exceptional performance (optional)</p>
            <div className="bonus-input">
              <label htmlFor="bonusScore">Bonus Points:</label>
              <input
                type="number"
                id="bonusScore"
                value={bonusScore}
                onChange={(e) => setBonusScore(e.target.value)}
                placeholder="0"
                min="0"
                max="20"
                step="0.1"
                disabled={teamStatus === 'Finalized'}
              />
            </div>
          </div>

          {/* Score Summary */}
          <div className="score-summary-card">
            <h2>Score Summary</h2>
            <div className="summary-content">
              <div className="score-breakdown">
                {sections.map((section, index) => {
                  const grade = sectionScores[section.section_name];
                  const sectionScore = grade ? (100 * section.section_weight) * (grade / 5) : 0;
                  return (
                    <div key={index} className="breakdown-item">
                      <span className="breakdown-label">{section.section_name}:</span>
                      <span className="breakdown-value">{sectionScore.toFixed(1)} pts</span>
                    </div>
                  );
                })}
                <div className="breakdown-item bonus">
                  <span className="breakdown-label">Bonus Score:</span>
                  <span className="breakdown-value">{parseFloat(bonusScore) || 0} pts</span>
                </div>
                <div className="breakdown-item total">
                  <span className="breakdown-label">Total Score:</span>
                  <span className="breakdown-value">{calculateTotalScore().toFixed(1)} pts</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="action-buttons">
            <button 
              onClick={handleCancel}
              className="btn-cancel"
              disabled={saving}
            >
              Cancel
            </button>
            
            {teamStatus !== 'Finalized' && (
              <button 
                onClick={handleSave}
                className="btn-save"
                disabled={saving}
              >
                {saving ? 'Saving...' : 'Save Draft'}
              </button>
            )}
            
            {teamStatus === 'Checked In' && (
              <button 
                onClick={handlePublish}
                className="btn-publish"
                disabled={saving}
              >
                {saving ? 'Publishing...' : 'Publish to Team'}
              </button>
            )}
            
            {teamStatus === 'Score Published' && (
              <button 
                onClick={handleFinalize}
                className="btn-finalize"
                disabled={saving}
              >
                {saving ? 'Finalizing...' : 'Finalize Scores'}
              </button>
            )}
            
            {teamStatus === 'Finalized' && (
              <div className="finalized-notice">
                <span className="finalized-text">✓ Scores are finalized and locked</span>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default ScoreTeam;
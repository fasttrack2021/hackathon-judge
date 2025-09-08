import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Breadcrumb from './Breadcrumb';
import './ViewMyTeams.css';

const ViewMyTeams = () => {
  const navigate = useNavigate();
  const [user] = useState(() => JSON.parse(localStorage.getItem('user') || '{}'));
  
  // State management
  const [teams, setTeams] = useState([]);
  const [filteredTeams, setFilteredTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showCallPopup, setShowCallPopup] = useState(false);
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  // Breadcrumb items
  const breadcrumbItems = [
    { label: 'Home', path: '/dashboard' },
    { label: 'View My Teams', path: '/view-my-teams' }
  ];

  useEffect(() => {
    loadAssignedTeams();
  }, []);

  useEffect(() => {
    filterAndSortTeams();
  }, [teams, searchTerm, statusFilter, sortConfig]);

  const loadAssignedTeams = async () => {
    try {
      setLoading(true);
      
      // TODO: Replace with actual API call
      // const response = await fetch(`/api/judges/${user.id}/teams`);
      // const teamsData = await response.json();
      
      // Mock data for assigned teams
      const mockTeams = [
        {
          id: 'T001',
          name: 'Innovation Squad',
          theme: 'AI & Machine Learning',
          teamLead: 'Alice Johnson',
          meetingUrl: 'https://zoom.us/j/123456789',
          status: 'scored',
          totalScore: 87.5,
          lastUpdated: '2024-01-15T10:30:00Z',
          sections: {
            'Technical Implementation': 4,
            'Innovation & Creativity': 5,
            'Presentation & Demo': 4
          },
          bonusScore: 7.5
        },
        {
          id: 'T002',
          name: 'Code Warriors',
          theme: 'Web Development',
          teamLead: 'Bob Smith',
          meetingUrl: 'https://meet.google.com/abc-defg-hij',
          status: 'in_progress',
          totalScore: null,
          lastUpdated: '2024-01-14T15:45:00Z',
          sections: {
            'Technical Implementation': 3,
            'Innovation & Creativity': null,
            'Presentation & Demo': null
          },
          bonusScore: null
        },
        {
          id: 'T003',
          name: 'Data Wizards',
          theme: 'Data Analytics',
          teamLead: 'Carol Davis',
          meetingUrl: 'https://teams.microsoft.com/l/meetup-join/xyz',
          status: 'not_started',
          totalScore: null,
          lastUpdated: '2024-01-13T09:15:00Z',
          sections: {},
          bonusScore: null
        },
        {
          id: 'T004',
          name: 'Mobile Masters',
          theme: 'Mobile Development',
          teamLead: 'David Wilson',
          meetingUrl: 'https://zoom.us/j/987654321',
          status: 'scored',
          totalScore: 92.3,
          lastUpdated: '2024-01-16T14:20:00Z',
          sections: {
            'Technical Implementation': 5,
            'Innovation & Creativity': 4,
            'Presentation & Demo': 5
          },
          bonusScore: 12.3
        },
        {
          id: 'T005',
          name: 'Cloud Pioneers',
          theme: 'Cloud Computing',
          teamLead: 'Eva Brown',
          meetingUrl: 'https://webex.com/meet/cloudpioneers',
          status: 'in_progress',
          totalScore: null,
          lastUpdated: '2024-01-15T11:00:00Z',
          sections: {
            'Technical Implementation': 4,
            'Innovation & Creativity': 3,
            'Presentation & Demo': null
          },
          bonusScore: null
        }
      ];
      
      setTeams(mockTeams);
      
    } catch (error) {
      console.error('Error loading assigned teams:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterAndSortTeams = () => {
    let filtered = teams.filter(team => {
      const matchesSearch = team.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           team.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           team.theme.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           team.teamLead.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || team.status === statusFilter;
      
      return matchesSearch && matchesStatus;
    });

    // Apply sorting
    if (sortConfig.key) {
      filtered.sort((a, b) => {
        let aValue = a[sortConfig.key];
        let bValue = b[sortConfig.key];
        
        // Handle null values
        if (aValue === null && bValue === null) return 0;
        if (aValue === null) return sortConfig.direction === 'asc' ? 1 : -1;
        if (bValue === null) return sortConfig.direction === 'asc' ? -1 : 1;
        
        // Handle different data types
        if (typeof aValue === 'string') {
          aValue = aValue.toLowerCase();
          bValue = bValue.toLowerCase();
        }
        
        if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    setFilteredTeams(filtered);
  };

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      'Ready for Match': { label: 'Ready for Match', className: 'status-ready-for-match' },
      'Checked In': { label: 'Checked In', className: 'status-checked-in' },
      'Score Published': { label: 'Score Published', className: 'status-score-published' },
      'Finalized': { label: 'Finalized', className: 'status-finalized' },
      // Legacy support
      'not_started': { label: 'Ready for Match', className: 'status-ready-for-match' },
      'in_progress': { label: 'Checked In', className: 'status-checked-in' },
      'scored': { label: 'Score Published', className: 'status-score-published' }
    };
    
    const config = statusConfig[status] || { label: status, className: 'status-default' };
    return <span className={`status-badge ${config.className}`}>{config.label}</span>;
  };



  const handleCallTeam = (team) => {
    setSelectedTeam(team);
    setShowCallPopup(true);
  };

  const handleScoreTeam = (teamId) => {
    navigate(`/score-team?teamId=${teamId}`);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) return '↕️';
    return sortConfig.direction === 'asc' ? '↑' : '↓';
  };

  if (loading) {
    return (
      <div className="view-my-teams-container">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading your assigned teams...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="view-my-teams-container">
      <Breadcrumb items={breadcrumbItems} />
      
      <div className="page-header">
        <h1>View My Teams</h1>
        <p>Manage and track your assigned teams for judging</p>
      </div>

      {/* Filters and Search */}
      <div className="filters-section">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search teams by name, ID, theme, or team lead..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        
        <div className="filter-controls">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="status-filter"
          >
            <option value="all">All Status</option>
            <option value="not_started">Not Started</option>
            <option value="in_progress">In Progress</option>
            <option value="scored">Scored</option>
          </select>
        </div>
      </div>



      {/* Teams Data Grid */}
      <div className="teams-grid-container">
        <div className="teams-grid">
          <table className="teams-table">
            <thead>
              <tr>
                <th onClick={() => handleSort('id')} className="sortable">
                  Team ID {getSortIcon('id')}
                </th>
                <th onClick={() => handleSort('name')} className="sortable">
                  Team Name {getSortIcon('name')}
                </th>
                <th onClick={() => handleSort('theme')} className="sortable">
                  Theme {getSortIcon('theme')}
                </th>
                <th onClick={() => handleSort('teamLead')} className="sortable">
                  Team Lead {getSortIcon('teamLead')}
                </th>
                <th onClick={() => handleSort('status')} className="sortable">
                  Status {getSortIcon('status')}
                </th>
                <th onClick={() => handleSort('totalScore')} className="sortable">
                  Score {getSortIcon('totalScore')}
                </th>
                <th onClick={() => handleSort('lastUpdated')} className="sortable">
                  Last Updated {getSortIcon('lastUpdated')}
                </th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredTeams.map(team => (
                <tr key={team.id} className="team-row">
                  <td className="team-id-cell">
                    <span className="team-id-badge">{team.id}</span>
                  </td>
                  <td className="team-name-cell">{team.name}</td>
                  <td className="theme-cell">
                    <span className="theme-badge">{team.theme}</span>
                  </td>
                  <td className="team-lead-cell">{team.teamLead}</td>
                  <td className="status-cell">
                    {getStatusBadge(team.status)}
                  </td>
                  <td className="score-cell">
                    {team.totalScore !== null ? (
                      <span className="score-value">{team.totalScore.toFixed(1)}</span>
                    ) : (
                      <span className="score-pending">-</span>
                    )}
                  </td>
                  <td className="date-cell">{formatDate(team.lastUpdated)}</td>
                  <td className="actions-cell">
                    <div className="action-buttons">
                      <button 
                        onClick={() => handleCallTeam(team)}
                        className="btn-call"
                        title="Call Team"
                      >
                        📞
                      </button>
                      <button 
                        onClick={() => handleScoreTeam(team.id)}
                        className="btn-score"
                        title="Score Team"
                      >
                        ⭐
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {filteredTeams.length === 0 && (
        <div className="no-teams-message">
          <div className="no-teams-icon">🔍</div>
          <h3>No teams found</h3>
          <p>Try adjusting your search criteria or filters.</p>
        </div>
      )}

      {/* Call Team Popup */}
      {showCallPopup && selectedTeam && (
        <div className="popup-overlay" onClick={() => setShowCallPopup(false)}>
          <div className="call-popup" onClick={(e) => e.stopPropagation()}>
            <div className="popup-header">
              <h3>Call Team: {selectedTeam.name}</h3>
              <button 
                onClick={() => setShowCallPopup(false)}
                className="close-button"
              >
                ×
              </button>
            </div>
            
            <div className="popup-content">
              <div className="team-info">
                <div className="info-row">
                  <span className="info-label">Team ID:</span>
                  <span className="info-value">{selectedTeam.id}</span>
                </div>
                <div className="info-row">
                  <span className="info-label">Team Lead:</span>
                  <span className="info-value">{selectedTeam.teamLead}</span>
                </div>
                <div className="info-row">
                  <span className="info-label">Theme:</span>
                  <span className="info-value">{selectedTeam.theme}</span>
                </div>
                <div className="info-row">
                  <span className="info-label">Meeting URL:</span>
                  <a 
                    href={selectedTeam.meetingUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="meeting-link"
                  >
                    {selectedTeam.meetingUrl}
                  </a>
                </div>
              </div>
              
              <div className="call-actions">
                <a 
                  href={selectedTeam.meetingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-join-meeting"
                >
                  Join Meeting
                </a>
                <button 
                  onClick={() => setShowCallPopup(false)}
                  className="btn-cancel-call"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ViewMyTeams;
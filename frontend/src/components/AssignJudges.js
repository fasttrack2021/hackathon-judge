import React, { useState, useEffect } from 'react';
import { useAuth } from '../App';
import Breadcrumb from './Breadcrumb';
import './AssignJudges.css';

const AssignJudges = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [teams, setTeams] = useState([]);
  const [judges, setJudges] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [filteredTeams, setFilteredTeams] = useState([]);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  
  // Filter states
  const [filters, setFilters] = useState({
    search: '',
    status: 'all',
    theme: 'all',
    assignmentStatus: 'all'
  });
  
  // Modal states
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [selectedJudges, setSelectedJudges] = useState([]);
  const [judgeSearchTerm, setJudgeSearchTerm] = useState('');
  
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  // Breadcrumb items
  const breadcrumbItems = [
    { label: 'Home', path: '/dashboard' },
    { label: 'Assign Judges', path: '/assign-judges' }
  ];

  // Load data
  useEffect(() => {
    loadData();
  }, []);

  // Filter teams when filters or data change
  useEffect(() => {
    filterAndSortTeams();
  }, [teams, assignments, filters, sortConfig]);

  const loadData = async () => {
    try {
      setLoading(true);
      
      // TODO: Replace with actual API calls
      // Simulate API calls
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock teams data
      const mockTeams = [
        {
          id: 'T001',
          name: 'Tech Innovators',
          theme: 'AI & Machine Learning',
          leadName: 'John Smith',
          leadEmail: 'john@example.com',
          memberCount: 4,
          status: 'Active'
        },
        {
          id: 'T002',
          name: 'Green Solutions',
          theme: 'Sustainability',
          leadName: 'Sarah Johnson',
          leadEmail: 'sarah@example.com',
          memberCount: 3,
          status: 'Active'
        },
        {
          id: 'T003',
          name: 'Data Wizards',
          theme: 'Data Analytics',
          leadName: 'Mike Chen',
          leadEmail: 'mike@example.com',
          memberCount: 5,
          status: 'Active'
        },
        {
          id: 'T004',
          name: 'Web Masters',
          theme: 'Web Development',
          leadName: 'Lisa Wang',
          leadEmail: 'lisa@example.com',
          memberCount: 4,
          status: 'Active'
        },
        {
          id: 'T005',
          name: 'Mobile Innovators',
          theme: 'Mobile Apps',
          leadName: 'David Brown',
          leadEmail: 'david@example.com',
          memberCount: 3,
          status: 'Inactive'
        }
      ];
      
      // Mock judges data
      const mockJudges = [
        {
          id: 'J001',
          name: 'Dr. Alice Cooper',
          email: 'alice@judge.com',
          expertise: ['AI & Machine Learning', 'Data Analytics'],
          maxTeams: 3,
          currentTeams: 2
        },
        {
          id: 'J002',
          name: 'Prof. Bob Wilson',
          email: 'bob@judge.com',
          expertise: ['Web Development', 'Mobile Apps'],
          maxTeams: 4,
          currentTeams: 1
        },
        {
          id: 'J003',
          name: 'Dr. Carol Davis',
          email: 'carol@judge.com',
          expertise: ['Sustainability', 'IoT & Hardware'],
          maxTeams: 3,
          currentTeams: 0
        },
        {
          id: 'J004',
          name: 'Mr. Daniel Lee',
          email: 'daniel@judge.com',
          expertise: ['Cybersecurity', 'Blockchain'],
          maxTeams: 2,
          currentTeams: 2
        },
        {
          id: 'J005',
          name: 'Ms. Emma Taylor',
          email: 'emma@judge.com',
          expertise: ['HealthTech', 'FinTech', 'EdTech'],
          maxTeams: 5,
          currentTeams: 1
        }
      ];
      
      // Mock assignments data
      const mockAssignments = [
        { teamId: 'T001', judgeIds: ['J001'] },
        { teamId: 'T002', judgeIds: ['J003'] },
        { teamId: 'T004', judgeIds: ['J002'] },
        { teamId: 'T005', judgeIds: ['J005'] }
      ];
      
      setTeams(mockTeams);
      setJudges(mockJudges);
      setAssignments(mockAssignments);
      
    } catch (error) {
      console.error('Error loading data:', error);
      showMessage('Error loading data. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const filterAndSortTeams = () => {
    let filtered = teams.filter(team => {
      const matchesSearch = team.name.toLowerCase().includes(filters.search.toLowerCase()) ||
                           team.leadName.toLowerCase().includes(filters.search.toLowerCase()) ||
                           team.id.toLowerCase().includes(filters.search.toLowerCase());
      const matchesStatus = filters.status === 'all' || team.status === filters.status;
      const matchesTheme = filters.theme === 'all' || team.theme === filters.theme;
      
      // Check assignment status
      const teamAssignment = assignments.find(a => a.teamId === team.id);
      const hasJudges = teamAssignment && teamAssignment.judgeIds.length > 0;
      let matchesAssignmentStatus = true;
      
      if (filters.assignmentStatus === 'assigned') {
        matchesAssignmentStatus = hasJudges;
      } else if (filters.assignmentStatus === 'unassigned') {
        matchesAssignmentStatus = !hasJudges;
      }
      
      return matchesSearch && matchesStatus && matchesTheme && matchesAssignmentStatus;
    });
    
    // Sort teams
    if (sortConfig.key) {
      filtered.sort((a, b) => {
        let aValue = a[sortConfig.key];
        let bValue = b[sortConfig.key];
        
        if (aValue < bValue) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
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

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const showMessage = (msg, type) => {
    setMessage(msg);
    setMessageType(type);
    setTimeout(() => {
      setMessage('');
      setMessageType('');
    }, 5000);
  };

  const openAssignModal = (team) => {
    setSelectedTeam(team);
    const currentAssignment = assignments.find(a => a.teamId === team.id);
    setSelectedJudges(currentAssignment ? currentAssignment.judgeIds : []);
    setShowAssignModal(true);
  };

  const closeAssignModal = () => {
    setShowAssignModal(false);
    setSelectedTeam(null);
    setSelectedJudges([]);
    setJudgeSearchTerm('');
  };

  const handleJudgeSelection = (judgeId) => {
    setSelectedJudges(prev => {
      if (prev.includes(judgeId)) {
        return []; // Remove the judge if already selected
      } else {
        return [judgeId]; // Only allow one judge per team
      }
    });
  };

  const handleSaveAssignment = async () => {
    try {
      // TODO: Replace with actual API call
      const updatedAssignments = assignments.filter(a => a.teamId !== selectedTeam.id);
      if (selectedJudges.length > 0) {
        updatedAssignments.push({ teamId: selectedTeam.id, judgeIds: selectedJudges });
      }
      
      setAssignments(updatedAssignments);
      
      // Update judge current teams count
      const updatedJudges = judges.map(judge => {
        const assignedTeams = updatedAssignments.filter(a => a.judgeIds.includes(judge.id)).length;
        return { ...judge, currentTeams: assignedTeams };
      });
      setJudges(updatedJudges);
      
      showMessage(
        selectedJudges.length > 0 
          ? `Successfully assigned judge to ${selectedTeam.name}!`
          : `Successfully removed judge from ${selectedTeam.name}!`,
        'success'
      );
      closeAssignModal();
    } catch (error) {
      console.error('Error saving assignment:', error);
      showMessage('Error saving assignment. Please try again.', 'error');
    }
  };

  const getTeamJudges = (teamId) => {
    const assignment = assignments.find(a => a.teamId === teamId);
    if (!assignment) return [];
    return judges.filter(judge => assignment.judgeIds.includes(judge.id));
  };

  const getAvailableJudges = (teamTheme) => {
    return judges.filter(judge => {
      const hasCapacity = judge.currentTeams < judge.maxTeams;
      const hasExpertise = judge.expertise.includes(teamTheme);
      const matchesSearch = judge.name.toLowerCase().includes(judgeSearchTerm.toLowerCase());
      return (hasCapacity || hasExpertise) && matchesSearch; // Show judges with capacity OR expertise AND matching search
    });
  };

  const getUniqueValues = (key) => {
    return [...new Set(teams.map(team => team[key]))];
  };

  const getAssignmentStats = () => {
    const totalTeams = teams.filter(t => t.status === 'Active').length;
    const assignedTeams = assignments.filter(a => a.judgeIds.length > 0).length;
    const unassignedTeams = totalTeams - assignedTeams;
    const totalJudges = judges.length;
    const activeJudges = judges.filter(j => j.currentTeams > 0).length;
    
    return { totalTeams, assignedTeams, unassignedTeams, totalJudges, activeJudges };
  };

  const stats = getAssignmentStats();

  if (loading) {
    return (
      <div className="assign-judges-container">
        <Breadcrumb items={breadcrumbItems} />
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading assignment data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="assign-judges-container">
      <Breadcrumb items={breadcrumbItems} />
      
      <div className="page-header">
        <h1>Assign Judges</h1>
        <p>Manage judge assignments for competition teams</p>
      </div>

      {/* Message Display */}
      {message && (
        <div className={`message ${messageType}`}>
          {message}
        </div>
      )}

      {/* Statistics Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <div className="stat-number">{stats.totalTeams}</div>
            <div className="stat-label">Active Teams</div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <div className="stat-number">{stats.assignedTeams}</div>
            <div className="stat-label">Assigned Teams</div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">⏳</div>
          <div className="stat-content">
            <div className="stat-number">{stats.unassignedTeams}</div>
            <div className="stat-label">Unassigned Teams</div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">⚖️</div>
          <div className="stat-content">
            <div className="stat-number">{stats.totalJudges}</div>
            <div className="stat-label">Total Judges</div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">🎯</div>
          <div className="stat-content">
            <div className="stat-number">{stats.activeJudges}</div>
            <div className="stat-label">Active Judges</div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="filters-section">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search teams by name, ID, or lead name..."
            value={filters.search}
            onChange={(e) => handleFilterChange('search', e.target.value)}
            className="search-input"
          />
        </div>
        
        <div className="filter-controls">
          <select
            value={filters.status}
            onChange={(e) => handleFilterChange('status', e.target.value)}
            className="filter-select"
          >
            <option value="all">All Status</option>
            {getUniqueValues('status').map(status => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
          
          <select
            value={filters.theme}
            onChange={(e) => handleFilterChange('theme', e.target.value)}
            className="filter-select"
          >
            <option value="all">All Themes</option>
            {getUniqueValues('theme').map(theme => (
              <option key={theme} value={theme}>{theme}</option>
            ))}
          </select>
          
          <select
            value={filters.assignmentStatus}
            onChange={(e) => handleFilterChange('assignmentStatus', e.target.value)}
            className="filter-select"
          >
            <option value="all">All Assignment Status</option>
            <option value="assigned">Assigned</option>
            <option value="unassigned">Unassigned</option>
          </select>
        </div>
      </div>

      {/* Teams Table */}
      <div className="teams-table-container">
        <div className="table-header">
          <h3>Teams Assignment ({filteredTeams.length} teams)</h3>
        </div>
        
        <div className="teams-table-wrapper">
          <table className="teams-table">
            <thead>
              <tr>
                <th onClick={() => handleSort('id')} className="sortable">
                  Team ID {sortConfig.key === 'id' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                </th>
                <th onClick={() => handleSort('name')} className="sortable">
                  Team Name {sortConfig.key === 'name' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                </th>
                <th onClick={() => handleSort('theme')} className="sortable">
                  Theme {sortConfig.key === 'theme' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                </th>
                <th onClick={() => handleSort('leadName')} className="sortable">
                  Team Lead {sortConfig.key === 'leadName' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                </th>

                <th>Assigned Judge</th>
                <th>Assignment Status</th>
                <th className="actions-column">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredTeams.map(team => {
                const teamJudges = getTeamJudges(team.id);
                const hasAssignment = teamJudges.length > 0;
                
                return (
                  <tr key={team.id} className="team-row">
                    <td className="team-id-cell">
                      <span className="team-id-badge">{team.id}</span>
                    </td>
                    <td className="team-name-cell">{team.name}</td>
                    <td className="theme-cell">
                      <span className="theme-badge">{team.theme}</span>
                    </td>
                    <td className="team-lead-cell">
                      <div className="lead-info">
                        <div className="lead-name">{team.leadName}</div>
                        <div className="lead-email">{team.leadEmail}</div>
                      </div>
                    </td>

                    <td className="judges-cell">
                      {teamJudges.length > 0 ? (
                        <div className="judge-info">
                          <span className="judge-name">{teamJudges[0].name}</span>
                          <span className="judge-email">{teamJudges[0].email}</span>
                        </div>
                      ) : (
                        <span className="no-judges">No judge assigned</span>
                      )}
                    </td>
                    <td className="assignment-status-cell">
                      <span className={`assignment-badge ${hasAssignment ? 'assigned' : 'unassigned'}`}>
                        {hasAssignment ? 'Assigned' : 'Unassigned'}
                      </span>
                    </td>
                    <td className="actions-cell">
                      <button 
                        className="btn-action btn-assign"
                        onClick={() => openAssignModal(team)}
                        title="Assign Judges"
                      >
                        ⚖️ Assign
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        
        {filteredTeams.length === 0 && (
          <div className="no-teams-message">
            <div className="no-teams-icon">🔍</div>
            <h3>No teams found</h3>
            <p>Try adjusting your search criteria or filters.</p>
          </div>
        )}
      </div>

      {/* Assignment Modal */}
      {showAssignModal && selectedTeam && (
        <div className="modal-overlay" onClick={closeAssignModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>⚖️ Assign Judges to {selectedTeam.name}</h3>
              <button className="close-button" onClick={closeAssignModal}>×</button>
            </div>
            
            <div className="modal-body">
              <div className="team-info">
                <p><strong>Team:</strong> {selectedTeam.name} ({selectedTeam.id})</p>
                <p><strong>Theme:</strong> {selectedTeam.theme}</p>
                <p><strong>Team Lead:</strong> {selectedTeam.leadName}</p>
              </div>
              
              <div className="judges-selection">
                <h4>Available Judges</h4>
                <p className="selection-hint">
                  Select one judge to assign to this team. Judges with matching expertise or available capacity are shown.
                </p>
                
                <div className="judge-search">
                  <input
                    type="text"
                    placeholder="Search judges by name..."
                    value={judgeSearchTerm}
                    onChange={(e) => setJudgeSearchTerm(e.target.value)}
                    className="judge-search-input"
                  />
                </div>
                
                <div className="judges-grid">
                  {getAvailableJudges(selectedTeam.theme).map(judge => {
                    const isSelected = selectedJudges.includes(judge.id);
                    const hasCapacity = judge.currentTeams < judge.maxTeams;
                    const hasExpertise = judge.expertise.includes(selectedTeam.theme);
                    
                    return (
                      <div 
                        key={judge.id} 
                        className={`judge-card ${
                          isSelected ? 'selected' : ''
                        } ${
                          !hasCapacity ? 'no-capacity' : ''
                        } ${
                          hasExpertise ? 'has-expertise' : ''
                        }`}
                        onClick={() => handleJudgeSelection(judge.id)}
                      >
                        <div className="judge-header">
                          <input 
                            type="radio" 
                            name="selectedJudge"
                            checked={isSelected}
                            onChange={() => handleJudgeSelection(judge.id)}
                          />
                          <span className="judge-name">{judge.name}</span>
                        </div>
                        
                        <div className="judge-details">
                          <div className="judge-email">{judge.email}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
                
                {getAvailableJudges(selectedTeam.theme).length === 0 && (
                  <div className="no-judges-available">
                    <p>No judges available for assignment.</p>
                  </div>
                )}
              </div>
              
              <div className="modal-actions">
                <button className="btn btn-secondary" onClick={closeAssignModal}>
                  Cancel
                </button>
                <button className="btn btn-primary" onClick={handleSaveAssignment}>
                  {selectedJudges.length > 0 ? 'Save Assignment (1 judge)' : 'Remove Assignment'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AssignJudges;
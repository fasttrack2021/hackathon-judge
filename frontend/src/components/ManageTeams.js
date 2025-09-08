import React, { useState, useEffect } from 'react';
import { useAuth } from '../App';
import Breadcrumb from './Breadcrumb';
import './ManageTeams.css';

const ManageTeams = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [teams, setTeams] = useState([]);
  const [filteredTeams, setFilteredTeams] = useState([]);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  
  // Filter and search states
  const [filters, setFilters] = useState({
    search: '',
    status: 'all',
    theme: 'all'
  });
  
  // Modal states
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState('add'); // 'add', 'edit', 'view'
  const [selectedTeam, setSelectedTeam] = useState(null);
  
  // Form states
  const [formData, setFormData] = useState({
    name: '',
    theme: '',
    leadName: '',
    leadEmail: '',
    leadPhone: '',
    memberCount: 1,
    status: 'Active',
    meetingUrl: '',
    code: '',
    slogan: '',
    description: ''
  });
  
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [selectedTeams, setSelectedTeams] = useState([]);

  // Breadcrumb items
  const breadcrumbItems = [
    { label: 'Home', path: '/dashboard' },
    { label: 'Manage Teams', path: '/manage-teams' }
  ];

  // Theme options
  const themeOptions = [
    'AI & Machine Learning',
    'Web Development',
    'Mobile Apps',
    'Data Analytics',
    'Cybersecurity',
    'IoT & Hardware',
    'Blockchain',
    'Game Development',
    'Sustainability',
    'HealthTech',
    'FinTech',
    'EdTech'
  ];

  // Load teams data
  useEffect(() => {
    loadTeams();
  }, []);

  // Filter teams when filters or teams change
  useEffect(() => {
    filterAndSortTeams();
  }, [teams, filters, sortConfig]);

  const loadTeams = async () => {
    try {
      setLoading(true);
      
      // TODO: Replace with actual API call
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock data
      const mockTeams = [
        {
          id: 'T001',
          name: 'Tech Innovators',
          theme: 'AI & Machine Learning',
          leadName: 'John Smith',
          leadEmail: 'john@example.com',
          leadPhone: '+1-555-0101',
          memberCount: 4,
          status: 'Ready for Match',
          meetingUrl: 'https://meet.google.com/abc-defg-hij',
          code: 'TECH2024',
          slogan: 'Innovation through Technology',
          description: 'We focus on creating AI solutions for everyday problems.',
          createdAt: '2024-01-10T09:00:00Z',
          lastUpdated: '2024-01-15T10:30:00Z'
        },
        {
          id: 'T002',
          name: 'Green Solutions',
          theme: 'Sustainability',
          leadName: 'Sarah Johnson',
          leadEmail: 'sarah@example.com',
          leadPhone: '+1-555-0102',
          memberCount: 3,
          status: 'Ready for Match',
          meetingUrl: 'https://zoom.us/j/123456789',
          code: 'GREEN2024',
          slogan: 'Building a Sustainable Future',
          description: 'Developing eco-friendly solutions for environmental challenges.',
          createdAt: '2024-01-11T14:20:00Z',
          lastUpdated: '2024-01-14T15:45:00Z'
        },
        {
          id: 'T003',
          name: 'Data Wizards',
          theme: 'Data Analytics',
          leadName: 'Mike Chen',
          leadEmail: 'mike@example.com',
          leadPhone: '+1-555-0103',
          memberCount: 5,
          status: 'Inactive',
          meetingUrl: 'https://teams.microsoft.com/l/meetup-join/xyz',
          code: 'DATA2024',
          slogan: 'Turning Data into Insights',
          description: 'Specializing in big data analytics and visualization.',
          createdAt: '2024-01-09T11:15:00Z',
          lastUpdated: '2024-01-13T09:20:00Z'
        }
      ];
      
      setTeams(mockTeams);
      
    } catch (error) {
      console.error('Error loading teams:', error);
      showMessage('Error loading teams. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const filterAndSortTeams = () => {
    let filtered = teams.filter(team => {
      const matchesSearch = team.name.toLowerCase().includes(filters.search.toLowerCase()) ||
                           team.leadName.toLowerCase().includes(filters.search.toLowerCase()) ||
                           team.id.toLowerCase().includes(filters.search.toLowerCase()) ||
                           team.leadEmail.toLowerCase().includes(filters.search.toLowerCase());
      const matchesStatus = filters.status === 'all' || team.status === filters.status;
      const matchesTheme = filters.theme === 'all' || team.theme === filters.theme;
      
      return matchesSearch && matchesStatus && matchesTheme;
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

  const openModal = (mode, team = null) => {
    setModalMode(mode);
    setSelectedTeam(team);
    
    if (mode === 'add') {
      setFormData({
        name: '',
        theme: '',
        leadName: '',
        leadEmail: '',
        status: 'Ready for Match',
        meetingUrl: '',
        slogan: ''
      });
    } else if (team) {
      setFormData({ ...team });
    }
    
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedTeam(null);
    setModalMode('add');
  };

  const handleFormChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      // TODO: Replace with actual API calls
      if (modalMode === 'add') {
        // Add new team
        const newTeam = {
          ...formData,
          id: `T${String(teams.length + 1).padStart(3, '0')}`,
          createdAt: new Date().toISOString(),
          lastUpdated: new Date().toISOString()
        };
        setTeams(prev => [...prev, newTeam]);
        showMessage('Team added successfully!', 'success');
      } else if (modalMode === 'edit') {
        // Update existing team
        const updatedTeam = {
          ...formData,
          lastUpdated: new Date().toISOString()
        };
        setTeams(prev => prev.map(team => 
          team.id === selectedTeam.id ? updatedTeam : team
        ));
        showMessage('Team updated successfully!', 'success');
      }
      
      closeModal();
    } catch (error) {
      console.error('Error saving team:', error);
      showMessage('Error saving team. Please try again.', 'error');
    }
  };

  const handleDelete = async (teamId) => {
    if (window.confirm('Are you sure you want to delete this team? This action cannot be undone.')) {
      try {
        // TODO: Replace with actual API call
        setTeams(prev => prev.filter(team => team.id !== teamId));
        showMessage('Team deleted successfully!', 'success');
      } catch (error) {
        console.error('Error deleting team:', error);
        showMessage('Error deleting team. Please try again.', 'error');
      }
    }
  };

  const handleBulkDelete = async () => {
    if (selectedTeams.length === 0) {
      showMessage('Please select teams to delete.', 'warning');
      return;
    }
    
    if (window.confirm(`Are you sure you want to delete ${selectedTeams.length} team(s)? This action cannot be undone.`)) {
      try {
        // TODO: Replace with actual API call
        setTeams(prev => prev.filter(team => !selectedTeams.includes(team.id)));
        setSelectedTeams([]);
        showMessage(`${selectedTeams.length} team(s) deleted successfully!`, 'success');
      } catch (error) {
        console.error('Error deleting teams:', error);
        showMessage('Error deleting teams. Please try again.', 'error');
      }
    }
  };

  const handleSelectTeam = (teamId) => {
    setSelectedTeams(prev => {
      if (prev.includes(teamId)) {
        return prev.filter(id => id !== teamId);
      } else {
        return [...prev, teamId];
      }
    });
  };

  const handleSelectAll = () => {
    if (selectedTeams.length === filteredTeams.length) {
      setSelectedTeams([]);
    } else {
      setSelectedTeams(filteredTeams.map(team => team.id));
    }
  };

  const handleExportExcel = () => {
    // TODO: Implement Excel export functionality
    showMessage('Excel export functionality will be implemented soon.', 'info');
  };

  const handleImportExcel = (event) => {
    const file = event.target.files[0];
    if (file) {
      // TODO: Implement Excel import functionality
      showMessage('Excel import functionality will be implemented soon.', 'info');
    }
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

  const getUniqueValues = (key) => {
    return [...new Set(teams.map(team => team[key]))];
  };

  if (loading) {
    return (
      <div className="manage-teams-container">
        <Breadcrumb items={breadcrumbItems} />
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading teams...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="manage-teams-container">
      <Breadcrumb items={breadcrumbItems} />
      
      <div className="page-header">
        <h1>Manage Teams</h1>
        <p>Create, edit, and manage all competition teams</p>
      </div>

      {/* Message Display */}
      {message && (
        <div className={`message ${messageType}`}>
          {message}
        </div>
      )}

      {/* Action Bar */}
      <div className="action-bar">
        <div className="action-buttons">
          <button 
            className="btn btn-primary"
            onClick={() => openModal('add')}
          >
            ➕ Add Team
          </button>
          
          <button 
            className="btn btn-danger"
            onClick={handleBulkDelete}
            disabled={selectedTeams.length === 0}
          >
            🗑️ Delete Selected ({selectedTeams.length})
          </button>
        </div>
        
        <div className="import-export-buttons">
          <button 
            className="btn btn-success"
            onClick={handleExportExcel}
          >
            📊 Export Excel
          </button>
          
          <label className="btn btn-info file-input-label">
            📁 Import Excel
            <input 
              type="file" 
              accept=".xlsx,.xls" 
              onChange={handleImportExcel}
              style={{ display: 'none' }}
            />
          </label>
        </div>
      </div>

      {/* Filters */}
      <div className="filters-section">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search teams by name, ID, lead name, or email..."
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
        </div>
      </div>

      {/* Teams Table */}
      <div className="teams-table-container">
        <div className="table-header">
          <div className="table-title">
            <h3>Teams ({filteredTeams.length} teams)</h3>
          </div>
          
          <div className="bulk-actions">
            <label className="select-all-checkbox">
              <input
                type="checkbox"
                checked={selectedTeams.length === filteredTeams.length && filteredTeams.length > 0}
                onChange={handleSelectAll}
              />
              Select All
            </label>
          </div>
        </div>
        
        <div className="teams-table-wrapper">
          <table className="teams-table">
            <thead>
              <tr>
                <th className="checkbox-column">Select</th>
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

                <th onClick={() => handleSort('status')} className="sortable">
                  Status {sortConfig.key === 'status' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                </th>
                <th onClick={() => handleSort('lastUpdated')} className="sortable">
                  Last Updated {sortConfig.key === 'lastUpdated' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                </th>
                <th className="actions-column">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredTeams.map(team => (
                <tr key={team.id} className="team-row">
                  <td className="checkbox-cell">
                    <input
                      type="checkbox"
                      checked={selectedTeams.includes(team.id)}
                      onChange={() => handleSelectTeam(team.id)}
                    />
                  </td>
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

                  <td className="status-cell">
                    <span className={`status-badge status-${team.status.toLowerCase().replace(/\s+/g, '-')}`}>
                      {team.status}
                    </span>
                  </td>
                  <td className="date-cell">{formatDate(team.lastUpdated)}</td>
                  <td className="actions-cell">
                    <div className="action-buttons">
                      <button 
                        className="btn-action btn-view"
                        onClick={() => openModal('view', team)}
                        title="View Details"
                      >
                        👁️
                      </button>
                      <button 
                        className="btn-action btn-edit"
                        onClick={() => openModal('edit', team)}
                        title="Edit Team"
                      >
                        ✏️
                      </button>
                      <button 
                        className="btn-action btn-delete"
                        onClick={() => handleDelete(team.id)}
                        title="Delete Team"
                      >
                        🗑️
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredTeams.length === 0 && (
          <div className="no-teams-message">
            <div className="no-teams-icon">🔍</div>
            <h3>No teams found</h3>
            <p>Try adjusting your search criteria or filters, or add a new team.</p>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>
                {modalMode === 'add' && '➕ Add New Team'}
                {modalMode === 'edit' && '✏️ Edit Team'}
                {modalMode === 'view' && '👁️ Team Details'}
              </h3>
              <button className="close-button" onClick={closeModal}>×</button>
            </div>
            
            <div className="modal-body">
              <form onSubmit={handleSubmit}>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Team Name *</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleFormChange('name', e.target.value)}
                      required
                      disabled={modalMode === 'view'}
                    />
                  </div>
                  
                  <div className="form-group">
                    <label>Theme *</label>
                    <select
                      value={formData.theme}
                      onChange={(e) => handleFormChange('theme', e.target.value)}
                      required
                      disabled={modalMode === 'view'}
                    >
                      <option value="">Select Theme</option>
                      {themeOptions.map(theme => (
                        <option key={theme} value={theme}>{theme}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="form-group">
                    <label>Team Lead Name *</label>
                    <input
                      type="text"
                      value={formData.leadName}
                      onChange={(e) => handleFormChange('leadName', e.target.value)}
                      required
                      disabled={modalMode === 'view'}
                    />
                  </div>
                  
                  <div className="form-group">
                    <label>Team Lead Email *</label>
                    <input
                      type="email"
                      value={formData.leadEmail}
                      onChange={(e) => handleFormChange('leadEmail', e.target.value)}
                      required
                      disabled={modalMode === 'view'}
                    />
                  </div>
                  
                  <div className="form-group">
                    <label>Status *</label>
                    <select
                      value={formData.status}
                      onChange={(e) => handleFormChange('status', e.target.value)}
                      required
                      disabled={modalMode === 'view'}
                    >
                      <option value="Ready for Match">Ready for Match</option>
                      <option value="Checked In">Checked In</option>
                      <option value="Score Published">Score Published</option>
                      <option value="Finalized">Finalized</option>
                    </select>
                  </div>
                  
                  <div className="form-group full-width">
                    <label>Meeting URL</label>
                    <input
                      type="url"
                      value={formData.meetingUrl}
                      onChange={(e) => handleFormChange('meetingUrl', e.target.value)}
                      disabled={modalMode === 'view' || user?.role === 'Committee'}
                    />
                  </div>
                  
                  <div className="form-group full-width">
                    <label>Team Slogan</label>
                    <input
                      type="text"
                      value={formData.slogan}
                      onChange={(e) => handleFormChange('slogan', e.target.value)}
                      disabled={modalMode === 'view'}
                    />
                  </div>
                </div>
                
                {modalMode !== 'view' && (
                  <div className="modal-actions">
                    <button type="button" className="btn btn-secondary" onClick={closeModal}>
                      Cancel
                    </button>
                    <button type="submit" className="btn btn-primary">
                      {modalMode === 'add' ? 'Add Team' : 'Update Team'}
                    </button>
                  </div>
                )}
                
                {modalMode === 'view' && (
                  <div className="modal-actions">
                    <button type="button" className="btn btn-secondary" onClick={closeModal}>
                      Close
                    </button>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageTeams;
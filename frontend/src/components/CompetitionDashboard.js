import React, { useState, useEffect } from 'react';
import { useAuth } from '../App';
import Breadcrumb from './Breadcrumb';
import './CompetitionDashboard.css';
import * as XLSX from 'xlsx';

const CompetitionDashboard = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [teams, setTeams] = useState([]);
  const [judges, setJudges] = useState([]);
  const [statistics, setStatistics] = useState({
    totalTeams: 0,
    totalJudges: 0,
    completedScoring: 0,
    pendingScoring: 0,
    averageScore: 0
  });
  
  // Filter states
  const [filters, setFilters] = useState({
    search: '',
    status: 'all',
    theme: 'all'
  });
  
  // Chart data
  const [chartData, setChartData] = useState({
    statusDistribution: [],
    themeDistribution: [],
    scoreDistribution: []
  });
  
  const [filteredTeams, setFilteredTeams] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  // Breadcrumb items
  const breadcrumbItems = [
    { label: 'Home', path: '/dashboard' },
    { label: 'Competition Dashboard', path: '/competition-dashboard' }
  ];

  // Load dashboard data
  useEffect(() => {
    loadDashboardData();
  }, []);

  // Filter and sort teams when filters or teams change
  useEffect(() => {
    filterAndSortTeams();
  }, [teams, filters, sortConfig]);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      
      // TODO: Replace with actual API calls
      // Simulate API calls
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock data
      const mockTeams = [
        {
          id: 'T001',
          name: 'Tech Innovators',
          theme: 'AI & Machine Learning',
          leadName: 'John Smith',
          leadEmail: 'john@example.com',
          status: 'Score Published',
          totalScore: 85,
          judgeName: 'Dr. Alice Brown',
          lastUpdated: '2024-01-15T10:30:00Z',
          meetingUrl: 'https://meet.google.com/abc-defg-hij'
        },
        {
          id: 'T002',
          name: 'Green Solutions',
          theme: 'Sustainability',
          leadName: 'Sarah Johnson',
          leadEmail: 'sarah@example.com',
          status: 'Checked In',
          totalScore: 78,
          judgeName: 'Prof. Bob Wilson',
          lastUpdated: '2024-01-14T15:45:00Z',
          meetingUrl: 'https://zoom.us/j/123456789'
        },
        {
          id: 'T003',
          name: 'Data Wizards',
          theme: 'Data Analytics',
          leadName: 'Mike Chen',
          leadEmail: 'mike@example.com',
          status: 'Ready for Match',
          totalScore: 92,
          judgeName: 'Ms. Carol Davis',
          lastUpdated: '2024-01-13T09:20:00Z',
          meetingUrl: 'https://teams.microsoft.com/l/meetup-join/xyz'
        }
      ];
      
      const mockJudges = [
        { id: 'J001', name: 'Dr. Alice Brown', email: 'alice@judge.com', assignedTeams: 2 },
        { id: 'J002', name: 'Prof. Bob Wilson', email: 'bob@judge.com', assignedTeams: 3 },
        { id: 'J003', name: 'Ms. Carol Davis', email: 'carol@judge.com', assignedTeams: 1 }
      ];
      
      setTeams(mockTeams);
      setJudges(mockJudges);
      
      // Calculate statistics
      const stats = {
        totalTeams: mockTeams.length,
        totalJudges: mockJudges.length,
        completedScoring: mockTeams.filter(t => t.status === 'Score Published').length,
        pendingScoring: mockTeams.filter(t => t.status === 'Checked In').length,
        averageScore: mockTeams.filter(t => t.totalScore).reduce((sum, t) => sum + t.totalScore, 0) / mockTeams.filter(t => t.totalScore).length || 0
      };
      setStatistics(stats);
      
      // Generate chart data
      generateChartData(mockTeams);
      
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateChartData = (teamsData) => {
    // Status distribution
    const statusCounts = teamsData.reduce((acc, team) => {
      acc[team.status] = (acc[team.status] || 0) + 1;
      return acc;
    }, {});
    
    // Theme distribution
    const themeCounts = teamsData.reduce((acc, team) => {
      acc[team.theme] = (acc[team.theme] || 0) + 1;
      return acc;
    }, {});
    
    setChartData({
      statusDistribution: Object.entries(statusCounts).map(([key, value]) => ({ name: key, value })),
      themeDistribution: Object.entries(themeCounts).map(([key, value]) => ({ name: key, value }))
    });
  };

  const filterAndSortTeams = () => {
    let filtered = teams.filter(team => {
      const matchesSearch = team.name.toLowerCase().includes(filters.search.toLowerCase()) ||
                           team.leadName.toLowerCase().includes(filters.search.toLowerCase()) ||
                           team.id.toLowerCase().includes(filters.search.toLowerCase());
      const matchesStatus = filters.status === 'all' || team.status === filters.status;
      const matchesTheme = filters.theme === 'all' || team.theme === filters.theme;
      
      return matchesSearch && matchesStatus && matchesTheme;
    });
    
    // Sort teams
    if (sortConfig.key) {
      filtered.sort((a, b) => {
        let aValue = a[sortConfig.key];
        let bValue = b[sortConfig.key];
        
        if (sortConfig.key === 'totalScore') {
          aValue = aValue || 0;
          bValue = bValue || 0;
        }
        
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

  const exportToExcel = () => {
    // Prepare data for export
    const exportData = filteredTeams.map(team => ({
      'Team ID': team.id,
      'Team Name': team.name,
      'Theme': team.theme,
      'Team Lead': team.leadName,
      'Lead Email': team.leadEmail,
      'Status': team.status,
      'Score': team.totalScore || '-',
      'Judge': team.judgeName || '-',
      'Last Updated': formatDate(team.lastUpdated),
      'Meeting URL': team.meetingUrl
    }));

    // Create workbook and worksheet
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.json_to_sheet(exportData);

    // Add worksheet to workbook
    XLSX.utils.book_append_sheet(wb, ws, 'Teams Data');

    // Generate filename with current date
    const date = new Date().toISOString().split('T')[0];
    const filename = `competition-teams-${date}.xlsx`;

    // Save file
     XLSX.writeFile(wb, filename);
   };

  if (loading) {
    return (
      <div className="competition-dashboard-container">
        <Breadcrumb items={breadcrumbItems} />
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading competition dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="competition-dashboard-container">
      <Breadcrumb items={breadcrumbItems} />
      
      <div className="page-header">
        <h1>Competition Dashboard</h1>
        <p>Overview of all teams, judges, and competition progress</p>
      </div>

      {/* Statistics Cards */}
      <div className="statistics-grid">
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <div className="stat-number">{statistics.totalTeams}</div>
            <div className="stat-label">Total Teams</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">⚖️</div>
          <div className="stat-content">
            <div className="stat-number">{statistics.totalJudges}</div>
            <div className="stat-label">Total Judges</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <div className="stat-number">{statistics.completedScoring}</div>
            <div className="stat-label">Completed Scoring</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">⏳</div>
          <div className="stat-content">
            <div className="stat-number">{statistics.pendingScoring}</div>
            <div className="stat-label">Pending Scoring</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <div className="stat-number">{statistics.averageScore.toFixed(1)}</div>
            <div className="stat-label">Average Score</div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="charts-section">
        <div className="chart-card">
          <h3>Team Status Distribution</h3>
          <div className="simple-chart">
            {chartData.statusDistribution.map((item, index) => (
              <div key={index} className="chart-item">
                <div className="chart-bar" style={{ width: `${(item.value / teams.length) * 100}%` }}></div>
                <span className="chart-label">{item.name}: {item.value}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="chart-card">
          <h3>Theme Distribution</h3>
          <div className="simple-chart">
            {chartData.themeDistribution.map((item, index) => (
              <div key={index} className="chart-item">
                <div className="chart-bar" style={{ width: `${(item.value / teams.length) * 100}%` }}></div>
                <span className="chart-label">{item.name}: {item.value}</span>
              </div>
            ))}
          </div>
        </div>
        

      </div>

      {/* Filters */}
      <div className="filters-section">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search teams by name, ID, or team lead..."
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
          <h3>Teams Overview ({filteredTeams.length} teams)</h3>
          <button onClick={exportToExcel} className="export-button">
            📥 Download Excel
          </button>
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
                <th onClick={() => handleSort('status')} className="sortable">
                  Status {sortConfig.key === 'status' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                </th>
                <th onClick={() => handleSort('totalScore')} className="sortable">
                  Score {sortConfig.key === 'totalScore' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                </th>
                <th onClick={() => handleSort('judgeName')} className="sortable">
                  Judge {sortConfig.key === 'judgeName' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                </th>
                <th onClick={() => handleSort('lastUpdated')} className="sortable">
                  Last Updated {sortConfig.key === 'lastUpdated' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                </th>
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
                  <td className="team-lead-cell">
                    <div className="lead-info">
                      <div className="lead-name">{team.leadName}</div>
                      <div className="lead-email">{team.leadEmail}</div>
                    </div>
                  </td>
                  <td className="status-cell">
                    <span className={`status-badge status-${team.status.toLowerCase().replace(' ', '-')}`}>
                      {team.status}
                    </span>
                  </td>
                  <td className="score-cell">
                    <span className="score-value">{team.totalScore || '-'}</span>
                  </td>
                  <td className="judge-name-cell">
                    <span className="judge-name">{team.judgeName || '-'}</span>
                  </td>
                  <td className="date-cell">{formatDate(team.lastUpdated)}</td>
                </tr>
              ))}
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
    </div>
  );
};

export default CompetitionDashboard;
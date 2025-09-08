import React, { useState, useEffect } from 'react';
import { useAuth } from '../App';
import Breadcrumb from './Breadcrumb';
import './CutoffAdmin.css';

const CutoffAdmin = () => {
  const { user } = useAuth();
  const [settings, setSettings] = useState({
    allowTeamMaintenance: true,
    allowJudgeScoring: true
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const breadcrumbItems = [
    { label: 'Home', path: '/dashboard' },
    { label: 'Cutoff Admin', path: '/cutoff-admin' }
  ];

  useEffect(() => {
    // TODO: Load current settings from backend
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      // TODO: Replace with actual API call
      // const response = await axios.get('/api/admin/cutoff-settings');
      // setSettings(response.data);
      console.log('Loading cutoff settings...');
    } catch (error) {
      console.error('Failed to load settings:', error);
    }
  };

  const handleToggle = (settingKey) => {
    setSettings(prev => ({
      ...prev,
      [settingKey]: !prev[settingKey]
    }));
  };

  const handleSave = async () => {
    setLoading(true);
    setMessage('');
    
    try {
      // TODO: Replace with actual API call
      // await axios.put('/api/admin/cutoff-settings', settings);
      console.log('Saving settings:', settings);
      setMessage('Settings saved successfully!');
      
      // Clear message after 3 seconds
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      console.error('Failed to save settings:', error);
      setMessage('Failed to save settings. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="cutoff-admin-container">
      <Breadcrumb items={breadcrumbItems} />
      
      <div className="page-header">
        <h1>🔧 Cutoff Admin</h1>
        <p>Manage competition settings and permissions</p>
      </div>

      <div className="settings-card">
        <h2>Competition Settings</h2>
        
        <div className="settings-section">
          <div className="setting-item">
            <div className="setting-info">
              <h3>Team Maintenance</h3>
              <p>Allow team leaders to maintain their team information, including meeting details, status, and slogan.</p>
            </div>
            <div className="setting-control">
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={settings.allowTeamMaintenance}
                  onChange={() => handleToggle('allowTeamMaintenance')}
                />
                <span className="toggle-slider"></span>
              </label>
              <span className={`status-text ${settings.allowTeamMaintenance ? 'enabled' : 'disabled'}`}>
                {settings.allowTeamMaintenance ? 'Enabled' : 'Disabled'}
              </span>
            </div>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <h3>Judge Scoring</h3>
              <p>Allow judges to score teams and publish results. When disabled, judges cannot submit or modify scores.</p>
            </div>
            <div className="setting-control">
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={settings.allowJudgeScoring}
                  onChange={() => handleToggle('allowJudgeScoring')}
                />
                <span className="toggle-slider"></span>
              </label>
              <span className={`status-text ${settings.allowJudgeScoring ? 'enabled' : 'disabled'}`}>
                {settings.allowJudgeScoring ? 'Enabled' : 'Disabled'}
              </span>
            </div>
          </div>
        </div>

        <div className="actions-section">
          <button 
            className="save-button"
            onClick={handleSave}
            disabled={loading}
          >
            {loading ? 'Saving...' : 'Save Settings'}
          </button>
          
          {message && (
            <div className={`message ${message.includes('Failed') ? 'error' : 'success'}`}>
              {message}
            </div>
          )}
        </div>
      </div>

      <div className="info-card">
        <h3>📋 Important Notes</h3>
        <ul>
          <li><strong>Team Maintenance:</strong> When disabled, team leaders will not be able to update their team information, meeting URLs, or change their status.</li>
          <li><strong>Judge Scoring:</strong> When disabled, judges will be unable to score teams or publish results. Existing scores will remain visible but cannot be modified.</li>
          <li><strong>Changes take effect immediately</strong> after saving and will apply to all users in the system.</li>
        </ul>
      </div>
    </div>
  );
};

export default CutoffAdmin;
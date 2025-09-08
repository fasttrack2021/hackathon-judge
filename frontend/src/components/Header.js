import React from 'react';
import { useAuth } from '../App';
import './Header.css';

const Header = () => {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  const getRoleDisplayName = (role) => {
    switch (role) {
      case 'COMMITTEE_MEMBER':
        return 'Committee Member';
      case 'TEAM_LEADER':
        return 'Team Leader';
      case 'JUDGE':
        return 'Judge';
      default:
        return role;
    }
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-left">
          <div className="logo">
            <span className="logo-text">🏆 Hackathon</span>
            <span className="logo-ai">AI</span>
          </div>
        </div>
        
        <div className="header-right">
          <div className="user-info">
            <span className="user-name">{user?.fullName}</span>
            <span className="user-role">({getRoleDisplayName(user?.role)})</span>
          </div>
          <button className="logout-button" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
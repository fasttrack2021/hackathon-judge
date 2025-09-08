import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../App';
import Header from './Header';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const getWelcomeMessage = () => {
    const roleMessages = {
      'COMMITTEE_MEMBER': 'Welcome to the Competition Management Dashboard',
      'JUDGE': 'Welcome to the Judging Dashboard',
      'TEAM_LEADER': 'Welcome to your Team Management Dashboard'
    };
    return roleMessages[user?.role] || 'Welcome to Hackathon AI Judge Admin';
  };

  const getDashboardCards = () => {
    switch (user?.role) {
      case 'TEAM_LEADER':
        return [
          {
            title: 'My Team Status',
            description: 'View your team\'s current status, submission details, and competition progress.',
            icon: '📊',
            action: () => navigate('/my-team-status')
          },
          {
            title: 'Maintain My Team',
            description: 'Update team information, manage team members, and edit project details.',
            icon: '👥',
            action: () => navigate('/maintain-my-team')
          }
        ];
      
      case 'JUDGE':
        return [
          {
            title: 'Score Team',
            description: 'Evaluate and score assigned teams based on judging criteria.',
            icon: '⭐',
            action: () => navigate('/score-team')
          },
          {
            title: 'View My Teams',
            description: 'See all teams assigned to you for judging and track your progress.',
            icon: '👁️',
            action: () => navigate('/view-my-teams')
          }
        ];
      
      case 'COMMITTEE_MEMBER':
        return [
          {
            title: 'Competition Dashboard',
            description: 'Overview of the entire competition, statistics, and progress tracking.',
            icon: '🏆',
            action: () => navigate('/competition-dashboard')
          },
          {
            title: 'Manage Teams',
            description: 'View, edit, and manage all registered teams and their submissions.',
            icon: '🔧',
            action: () => navigate('/manage-teams')
          },
          {
            title: 'Assign Judges',
            description: 'Assign judges to teams and manage judging assignments.',
            icon: '⚖️',
            action: () => navigate('/assign-judges')
          },
          {
            title: 'Cutoff Admin',
            description: 'Manage scoring cutoffs, finalist selection, and competition results.',
            icon: '📈',
            action: () => navigate('/cutoff-admin')
          }
        ];
      
      default:
        return [];
    }
  };

  return (
    <div className="App">
      <Header />
      <main className="main-content">
        <div className="dashboard-container">
          <h1 className="dashboard-title">{getWelcomeMessage()}</h1>
          
          <div className="dashboard-cards">
            {getDashboardCards().map((card, index) => (
              <div 
                key={index} 
                className="dashboard-card"
                onClick={card.action}
              >
                <div className="card-icon">{card.icon}</div>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
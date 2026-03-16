import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import SubjectCard from '../components/SubjectCard';
import ActivityHeatmap from '../components/ActivityHeatmap';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const [subjects, setSubjects] = useState([]);
  const [dsaProgress, setDsaProgress] = useState({ totalSolved: 0, byDifficulty: [] });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchSubjects();
    fetchDSAProgress();
  }, []);

  const fetchSubjects = async () => {
    try {
      const response = await axios.get('/api/subjects/student/progress');
      setSubjects(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching subjects:', error);
      setLoading(false);
    }
  };

  const fetchDSAProgress = async () => {
    try {
      const response = await axios.get('/api/dsa/progress');
      setDsaProgress(response.data);
    } catch (error) {
      console.error('Error fetching DSA progress:', error);
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Welcome to Your Dashboard</h1>
        <p>Track your progress and continue learning</p>
      </div>

      <div className="dashboard-section">
        <div className="section-header">
          <h2>Your Subjects</h2>
        </div>
        
        <div className="subjects-grid">
          {subjects.length > 0 ? (
            subjects.map((item) => (
              <SubjectCard
                key={item.subject._id}
                subject={item.subject}
                totalQuestions={item.totalQuestions}
                solvedQuestions={item.solvedQuestions}
                progress={item.progress}
              />
            ))
          ) : (
            <p className="empty-message">No subjects available yet. Check back later!</p>
          )}
        </div>
      </div>

      <div className="dashboard-section">
        <div className="section-header">
          <h2>DSA Progress</h2>
          <button 
            className="btn-secondary"
            onClick={() => navigate('/dsa')}
          >
            View All Problems →
          </button>
        </div>
        
        <div className="dsa-stats">
          <div className="dsa-stat-card">
            <h3>{dsaProgress.totalSolved}</h3>
            <p>Total Problems Solved</p>
          </div>
          
          {dsaProgress.byDifficulty.map((item) => (
            <div key={item.difficulty} className="dsa-stat-card">
              <h3>{item.solved} / {item.total}</h3>
              <p className={`difficulty-${item.difficulty.toLowerCase()}`}>
                {item.difficulty}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="dashboard-section">
        <ActivityHeatmap />
      </div>
    </div>
  );
};

export default Dashboard;

import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/SubjectCard.css';

const SubjectCard = ({ subject, totalQuestions, solvedQuestions, progress }) => {
  const navigate = useNavigate();

  return (
    <div className="subject-card" onClick={() => navigate(`/subject/${subject._id}`)}>
      <div className="subject-header">
        <h3>{subject.name}</h3>
      </div>
      
      <p className="subject-description">{subject.description}</p>
      
      <div className="subject-stats">
        <div className="stat">
          <span className="stat-number">{solvedQuestions}</span>
          <span className="stat-label">/ {totalQuestions} Solved</span>
        </div>
      </div>

      <div className="progress-container">
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="progress-text">{progress}%</span>
      </div>

      <button className="btn-continue">
        Continue Learning →
      </button>
    </div>
  );
};

export default SubjectCard;

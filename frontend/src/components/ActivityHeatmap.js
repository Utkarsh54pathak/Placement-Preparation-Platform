import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../styles/ActivityHeatmap.css';

const ActivityHeatmap = () => {
  const [activityData, setActivityData] = useState([]);
  const [stats, setStats] = useState({ totalSubmissions: 0, activeDays: 0, currentStreak: 0 });

  useEffect(() => {
    fetchActivityData();
    fetchStats();
  }, []);

  const fetchActivityData = async () => {
    try {
      const response = await axios.get('/api/activity/heatmap');
      setActivityData(response.data);
    } catch (error) {
      console.error('Error fetching activity data:', error);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await axios.get('/api/activity/stats');
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const getLast365Days = () => {
    const days = [];
    const today = new Date();
    
    for (let i = 364; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      days.push(date.toISOString().split('T')[0]);
    }
    
    return days;
  };

  const getColorIntensity = (count) => {
    if (count === 0) return 'level-0';
    if (count <= 2) return 'level-1';
    if (count <= 5) return 'level-2';
    if (count <= 10) return 'level-3';
    return 'level-4';
  };

  const getSubmissionCount = (date) => {
    const activity = activityData.find(a => a.date === date);
    return activity ? activity.submissionsCount : 0;
  };

  const days = getLast365Days();
  const weeks = [];
  
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }

  return (
    <div className="activity-heatmap">
      <h3>Activity Throughout the Year</h3>
      
      <div className="stats-row">
        <div className="stat-box">
          <div className="stat-value">{stats.totalSubmissions}</div>
          <div className="stat-label">Total Submissions</div>
        </div>
        <div className="stat-box">
          <div className="stat-value">{stats.activeDays}</div>
          <div className="stat-label">Active Days</div>
        </div>
        <div className="stat-box">
          <div className="stat-value">{stats.currentStreak}</div>
          <div className="stat-label">Current Streak</div>
        </div>
      </div>

      <div className="heatmap-container">
        {weeks.map((week, weekIndex) => (
          <div key={weekIndex} className="heatmap-week">
            {week.map((day, dayIndex) => {
              const count = getSubmissionCount(day);
              return (
                <div
                  key={dayIndex}
                  className={`heatmap-day ${getColorIntensity(count)}`}
                  title={`${day}: ${count} submissions`}
                />
              );
            })}
          </div>
        ))}
      </div>

      <div className="heatmap-legend">
        <span>Less</span>
        <div className="legend-box level-0" />
        <div className="legend-box level-1" />
        <div className="legend-box level-2" />
        <div className="legend-box level-3" />
        <div className="legend-box level-4" />
        <span>More</span>
      </div>
    </div>
  );
};

export default ActivityHeatmap;

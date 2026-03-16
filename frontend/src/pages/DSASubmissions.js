import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import '../styles/Submissions.css';

const DSASubmissions = () => {
  const { id } = useParams();
  const [problem, setProblem] = useState(null);
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProblem();
    fetchSubmissions();
  }, [id]);

  const fetchProblem = async () => {
    try {
      const response = await axios.get(`/api/dsa/${id}`);
      setProblem(response.data);
    } catch (error) {
      console.error('Error fetching problem:', error);
    }
  };

  const fetchSubmissions = async () => {
    try {
      const response = await axios.get(`/api/dsa/problem/${id}/submissions`);
      setSubmissions(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching submissions:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="submissions-page">
      <div className="page-header">
        <h1>Submissions: {problem?.title}</h1>
        <span className={`badge difficulty-${problem?.difficulty.toLowerCase()}`}>
          {problem?.difficulty}
        </span>
      </div>

      <div className="submissions-container">
        <h2>Student Submissions ({submissions.length})</h2>
        
        {submissions.length > 0 ? (
          <div className="submissions-grid">
            {submissions.map((submission) => (
              <div key={submission._id} className="submission-card">
                <div className="submission-header">
                  <div>
                    <h3>{submission.studentId.name}</h3>
                    <p className="student-email">{submission.studentId.email}</p>
                  </div>
                  <div className="submission-meta">
                    <span className="language-badge">{submission.language}</span>
                    <span className="submission-time">
                      {new Date(submission.submittedAt).toLocaleString()}
                    </span>
                  </div>
                </div>
                
                <div className="code-display">
                  <pre>{submission.code}</pre>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="empty-message">No submissions yet for this problem.</p>
        )}
      </div>
    </div>
  );
};

export default DSASubmissions;

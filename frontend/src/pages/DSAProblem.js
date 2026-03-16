import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import '../styles/DSAProblem.css';

const DSAProblem = () => {
  const { id } = useParams();
  const [problem, setProblem] = useState(null);
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [submissions, setSubmissions] = useState([]);
  const [activeTab, setActiveTab] = useState('problem');
  const [loading, setLoading] = useState(true);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  useEffect(() => {
    fetchProblem();
    fetchSubmissions();
  }, [id]);

  const fetchProblem = async () => {
    try {
      const response = await axios.get(`/api/dsa/${id}`);
      setProblem(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching problem:', error);
      setLoading(false);
    }
  };

  const fetchSubmissions = async () => {
    try {
      const response = await axios.get('/api/dsa/submissions/me');
      const problemSubmissions = response.data.filter(
        sub => sub.problemId._id === id
      );
      setSubmissions(problemSubmissions);
    } catch (error) {
      console.error('Error fetching submissions:', error);
    }
  };

  const handleSubmit = async () => {
    if (!code.trim()) {
      alert('Please write some code before submitting');
      return;
    }

    try {
      await axios.post('/api/dsa/submit', {
        problemId: id,
        code,
        language
      });
      
      setSubmitSuccess(true);
      setTimeout(() => setSubmitSuccess(false), 3000);
      fetchSubmissions();
    } catch (error) {
      console.error('Error submitting solution:', error);
      alert('Error submitting solution');
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="dsa-problem-page">
      <div className="problem-container">
        <div className="problem-sidebar">
          <div className="tabs-vertical">
            <button 
              className={`tab ${activeTab === 'problem' ? 'active' : ''}`}
              onClick={() => setActiveTab('problem')}
            >
              Problem
            </button>
            <button 
              className={`tab ${activeTab === 'submissions' ? 'active' : ''}`}
              onClick={() => setActiveTab('submissions')}
            >
              Submissions ({submissions.length})
            </button>
          </div>

          <div className="tab-content">
            {activeTab === 'problem' && (
              <div className="problem-description">
                <h2>{problem?.title}</h2>
                <span className={`badge difficulty-${problem?.difficulty.toLowerCase()}`}>
                  {problem?.difficulty}
                </span>
                
                <div className="problem-tags">
                  {problem?.tags.map((tag, index) => (
                    <span key={index} className="tag">{tag}</span>
                  ))}
                </div>

                <div className="description-text">
                  {problem?.description}
                </div>
              </div>
            )}

            {activeTab === 'submissions' && (
              <div className="submissions-list">
                <h3>Your Submissions</h3>
                {submissions.length > 0 ? (
                  submissions.map((sub) => (
                    <div key={sub._id} className="submission-item">
                      <div className="submission-header">
                        <span className="submission-lang">{sub.language}</span>
                        <span className="submission-date">
                          {new Date(sub.submittedAt).toLocaleString()}
                        </span>
                      </div>
                      <pre className="submission-code">{sub.code}</pre>
                    </div>
                  ))
                ) : (
                  <p className="empty-message">No submissions yet</p>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="code-editor-section">
          <div className="editor-header">
            <select 
              value={language} 
              onChange={(e) => setLanguage(e.target.value)}
              className="language-select"
            >
              <option value="javascript">JavaScript</option>
              <option value="python">Python</option>
              <option value="java">Java</option>
              <option value="cpp">C++</option>
            </select>

            <button onClick={handleSubmit} className="btn-submit">
              Submit Solution
            </button>
          </div>

          {submitSuccess && (
            <div className="success-message">
              ✓ Solution submitted successfully!
            </div>
          )}

          <textarea
            className="code-editor"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="// Write your solution here..."
            spellCheck="false"
          />
        </div>
      </div>
    </div>
  );
};

export default DSAProblem;

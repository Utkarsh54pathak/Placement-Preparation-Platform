import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/AdminDashboard.css';

const AdminDashboard = () => {
  const [subjects, setSubjects] = useState([]);
  const [dsaProblems, setDsaProblems] = useState([]);
  const [activeTab, setActiveTab] = useState('subjects');
  const navigate = useNavigate();

  useEffect(() => {
    fetchSubjects();
    fetchDSAProblems();
  }, []);

  const fetchSubjects = async () => {
    try {
      const response = await axios.get('/api/subjects');
      setSubjects(response.data);
    } catch (error) {
      console.error('Error fetching subjects:', error);
    }
  };

  const fetchDSAProblems = async () => {
    try {
      const response = await axios.get('/api/dsa');
      setDsaProblems(response.data);
    } catch (error) {
      console.error('Error fetching DSA problems:', error);
    }
  };

  const handleDeleteSubject = async (id) => {
    if (window.confirm('Are you sure you want to delete this subject?')) {
      try {
        await axios.delete(`/api/subjects/${id}`);
        fetchSubjects();
      } catch (error) {
        console.error('Error deleting subject:', error);
      }
    }
  };

  const handleDeleteProblem = async (id) => {
    if (window.confirm('Are you sure you want to delete this problem?')) {
      try {
        await axios.delete(`/api/dsa/${id}`);
        fetchDSAProblems();
      } catch (error) {
        console.error('Error deleting problem:', error);
      }
    }
  };

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        <p>Manage subjects, questions, and problems</p>
      </div>

      <div className="tabs">
        <button 
          className={`tab ${activeTab === 'subjects' ? 'active' : ''}`}
          onClick={() => setActiveTab('subjects')}
        >
          Subjects
        </button>
        <button 
          className={`tab ${activeTab === 'dsa' ? 'active' : ''}`}
          onClick={() => setActiveTab('dsa')}
        >
          DSA Problems
        </button>
      </div>

      {activeTab === 'subjects' && (
        <div className="admin-section">
          <div className="section-header">
            <h2>Subjects</h2>
            <button 
              className="btn-primary"
              onClick={() => navigate('/admin/subject/create')}
            >
              + Add Subject
            </button>
          </div>

          <div className="admin-table">
            {subjects.length > 0 ? (
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Description</th>
                    <th>Created By</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {subjects.map((subject) => (
                    <tr key={subject._id}>
                      <td>{subject.name}</td>
                      <td>{subject.description}</td>
                      <td>{subject.adminId?.name}</td>
                      <td>
                        <button 
                          className="btn-small btn-manage"
                          onClick={() => navigate(`/admin/subject/${subject._id}`)}
                        >
                          Manage
                        </button>
                        <button 
                          className="btn-small btn-delete"
                          onClick={() => handleDeleteSubject(subject._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p className="empty-message">No subjects yet. Create one to get started!</p>
            )}
          </div>
        </div>
      )}

      {activeTab === 'dsa' && (
        <div className="admin-section">
          <div className="section-header">
            <h2>DSA Problems</h2>
            <button 
              className="btn-primary"
              onClick={() => navigate('/admin/dsa/create')}
            >
              + Add Problem
            </button>
          </div>

          <div className="admin-table">
            {dsaProblems.length > 0 ? (
              <table>
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Difficulty</th>
                    <th>Tags</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {dsaProblems.map((problem) => (
                    <tr key={problem._id}>
                      <td>{problem.title}</td>
                      <td>
                        <span className={`badge difficulty-${problem.difficulty.toLowerCase()}`}>
                          {problem.difficulty}
                        </span>
                      </td>
                      <td>
                        {problem.tags.map((tag, i) => (
                          <span key={i} className="tag">{tag}</span>
                        ))}
                      </td>
                      <td>
                        <button 
                          className="btn-small btn-manage"
                          onClick={() => navigate(`/admin/dsa/${problem._id}/submissions`)}
                        >
                          Submissions
                        </button>
                        <button 
                          className="btn-small btn-delete"
                          onClick={() => handleDeleteProblem(problem._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p className="empty-message">No DSA problems yet. Create one to get started!</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;

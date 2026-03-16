import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/CreateForm.css';

const CreateSubject = () => {
  const [formData, setFormData] = useState({
    name: '',
    description: ''
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await axios.post('/api/subjects', formData);
      alert('Subject created successfully!');
      navigate(`/admin/subject/${response.data._id}`);
    } catch (error) {
      console.error('Error creating subject:', error);
      alert('Error creating subject');
    }
  };

  return (
    <div className="create-form-page">
      <div className="form-container">
        <h1>Create New Subject</h1>
        
        <form onSubmit={handleSubmit} className="create-form">
          <div className="form-group">
            <label>Subject Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="e.g., Data Structures & Algorithms"
            />
          </div>

          <div className="form-group">
            <label>Description *</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows="4"
              placeholder="Brief description of the subject..."
            />
          </div>

          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={() => navigate('/admin')}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Create Subject
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateSubject;

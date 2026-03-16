import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/CreateForm.css';

const CreateDSAProblem = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    difficulty: 'Easy',
    tags: ''
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const tagsArray = formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag);
      
      await axios.post('/api/dsa', {
        ...formData,
        tags: tagsArray
      });
      
      alert('DSA Problem created successfully!');
      navigate('/admin');
    } catch (error) {
      console.error('Error creating DSA problem:', error);
      alert('Error creating DSA problem');
    }
  };

  return (
    <div className="create-form-page">
      <div className="form-container">
        <h1>Create New DSA Problem</h1>
        
        <form onSubmit={handleSubmit} className="create-form">
          <div className="form-group">
            <label>Problem Title *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              placeholder="e.g., Two Sum"
            />
          </div>

          <div className="form-group">
            <label>Description *</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows="8"
              placeholder="Detailed problem description, constraints, and examples..."
            />
          </div>

          <div className="form-group">
            <label>Difficulty *</label>
            <select
              name="difficulty"
              value={formData.difficulty}
              onChange={handleChange}
            >
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>

          <div className="form-group">
            <label>Tags (comma-separated)</label>
            <input
              type="text"
              name="tags"
              value={formData.tags}
              onChange={handleChange}
              placeholder="e.g., Array, Hash Table, Two Pointers"
            />
          </div>

          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={() => navigate('/admin')}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Create Problem
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateDSAProblem;

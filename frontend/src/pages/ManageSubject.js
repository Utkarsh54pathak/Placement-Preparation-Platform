import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import '../styles/ManageSubject.css';

const ManageSubject = () => {
  const { id } = useParams();
  const [subject, setSubject] = useState(null);
  const [activeTab, setActiveTab] = useState('mcqs');
  
  // MCQ state
  const [mcqs, setMcqs] = useState([]);
  const [mcqForm, setMcqForm] = useState({
    question: '',
    optionA: '',
    optionB: '',
    optionC: '',
    optionD: '',
    correctAnswer: 'A'
  });

  // Note state
  const [notes, setNotes] = useState([]);
  const [noteForm, setNoteForm] = useState({
    title: '',
    content: '',
    fileUrl: ''
  });

  useEffect(() => {
    fetchSubject();
    fetchMCQs();
    fetchNotes();
  }, [id]);

  const fetchSubject = async () => {
    try {
      const response = await axios.get(`/api/subjects/${id}`);
      setSubject(response.data);
    } catch (error) {
      console.error('Error fetching subject:', error);
    }
  };

  const fetchMCQs = async () => {
    try {
      const response = await axios.get(`/api/mcqs/subject/${id}`);
      setMcqs(response.data);
    } catch (error) {
      console.error('Error fetching MCQs:', error);
    }
  };

  const fetchNotes = async () => {
    try {
      const response = await axios.get(`/api/notes/subject/${id}`);
      setNotes(response.data);
    } catch (error) {
      console.error('Error fetching notes:', error);
    }
  };

  const handleMCQSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/mcqs', {
        subjectId: id,
        ...mcqForm
      });
      
      setMcqForm({
        question: '',
        optionA: '',
        optionB: '',
        optionC: '',
        optionD: '',
        correctAnswer: 'A'
      });
      
      fetchMCQs();
      alert('MCQ added successfully!');
    } catch (error) {
      console.error('Error creating MCQ:', error);
      alert('Error creating MCQ');
    }
  };

  const handleNoteSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/notes', {
        subjectId: id,
        ...noteForm
      });
      
      setNoteForm({
        title: '',
        content: '',
        fileUrl: ''
      });
      
      fetchNotes();
      alert('Note added successfully!');
    } catch (error) {
      console.error('Error creating note:', error);
      alert('Error creating note');
    }
  };

  const handleDeleteMCQ = async (mcqId) => {
    if (window.confirm('Are you sure you want to delete this MCQ?')) {
      try {
        await axios.delete(`/api/mcqs/${mcqId}`);
        fetchMCQs();
      } catch (error) {
        console.error('Error deleting MCQ:', error);
      }
    }
  };

  const handleDeleteNote = async (noteId) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      try {
        await axios.delete(`/api/notes/${noteId}`);
        fetchNotes();
      } catch (error) {
        console.error('Error deleting note:', error);
      }
    }
  };

  return (
    <div className="manage-subject">
      <div className="page-header">
        <h1>Manage: {subject?.name}</h1>
        <p>{subject?.description}</p>
      </div>

      <div className="tabs">
        <button 
          className={`tab ${activeTab === 'mcqs' ? 'active' : ''}`}
          onClick={() => setActiveTab('mcqs')}
        >
          MCQs ({mcqs.length})
        </button>
        <button 
          className={`tab ${activeTab === 'notes' ? 'active' : ''}`}
          onClick={() => setActiveTab('notes')}
        >
          Notes ({notes.length})
        </button>
      </div>

      {activeTab === 'mcqs' && (
        <div className="admin-section">
          <h2>Add New MCQ</h2>
          <form onSubmit={handleMCQSubmit} className="form-card">
            <div className="form-group">
              <label>Question *</label>
              <textarea
                value={mcqForm.question}
                onChange={(e) => setMcqForm({...mcqForm, question: e.target.value})}
                required
                rows="3"
              />
            </div>

            <div className="options-grid">
              <div className="form-group">
                <label>Option A *</label>
                <input
                  type="text"
                  value={mcqForm.optionA}
                  onChange={(e) => setMcqForm({...mcqForm, optionA: e.target.value})}
                  required
                />
              </div>

              <div className="form-group">
                <label>Option B *</label>
                <input
                  type="text"
                  value={mcqForm.optionB}
                  onChange={(e) => setMcqForm({...mcqForm, optionB: e.target.value})}
                  required
                />
              </div>

              <div className="form-group">
                <label>Option C *</label>
                <input
                  type="text"
                  value={mcqForm.optionC}
                  onChange={(e) => setMcqForm({...mcqForm, optionC: e.target.value})}
                  required
                />
              </div>

              <div className="form-group">
                <label>Option D *</label>
                <input
                  type="text"
                  value={mcqForm.optionD}
                  onChange={(e) => setMcqForm({...mcqForm, optionD: e.target.value})}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Correct Answer *</label>
              <select
                value={mcqForm.correctAnswer}
                onChange={(e) => setMcqForm({...mcqForm, correctAnswer: e.target.value})}
              >
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="C">C</option>
                <option value="D">D</option>
              </select>
            </div>

            <button type="submit" className="btn-primary">Add MCQ</button>
          </form>

          <h2>Existing MCQs</h2>
          <div className="mcqs-list">
            {mcqs.map((mcq, index) => (
              <div key={mcq._id} className="mcq-item">
                <h4>Q{index + 1}: {mcq.question}</h4>
                <div className="mcq-options">
                  <p>A. {mcq.optionA}</p>
                  <p>B. {mcq.optionB}</p>
                  <p>C. {mcq.optionC}</p>
                  <p>D. {mcq.optionD}</p>
                </div>
                <p className="correct-answer">Correct: {mcq.correctAnswer}</p>
                <button 
                  className="btn-small btn-delete"
                  onClick={() => handleDeleteMCQ(mcq._id)}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'notes' && (
        <div className="admin-section">
          <h2>Add New Note</h2>
          <form onSubmit={handleNoteSubmit} className="form-card">
            <div className="form-group">
              <label>Title *</label>
              <input
                type="text"
                value={noteForm.title}
                onChange={(e) => setNoteForm({...noteForm, title: e.target.value})}
                required
              />
            </div>

            <div className="form-group">
              <label>Content *</label>
              <textarea
                value={noteForm.content}
                onChange={(e) => setNoteForm({...noteForm, content: e.target.value})}
                required
                rows="6"
              />
            </div>

            <div className="form-group">
              <label>File URL (optional)</label>
              <input
                type="url"
                value={noteForm.fileUrl}
                onChange={(e) => setNoteForm({...noteForm, fileUrl: e.target.value})}
                placeholder="https://example.com/file.pdf"
              />
            </div>

            <button type="submit" className="btn-primary">Add Note</button>
          </form>

          <h2>Existing Notes</h2>
          <div className="notes-list">
            {notes.map((note) => (
              <div key={note._id} className="note-item">
                <h4>{note.title}</h4>
                <p>{note.content}</p>
                {note.fileUrl && (
                  <a href={note.fileUrl} target="_blank" rel="noopener noreferrer">
                    View File
                  </a>
                )}
                <button 
                  className="btn-small btn-delete"
                  onClick={() => handleDeleteNote(note._id)}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageSubject;

import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import '../styles/Subject.css';

const Subject = () => {
  const { id } = useParams();
  const [subject, setSubject] = useState(null);
  const [mcqs, setMcqs] = useState([]);
  const [notes, setNotes] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [activeTab, setActiveTab] = useState('questions');
  const [loading, setLoading] = useState(true);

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
      setLoading(false);
    } catch (error) {
      console.error('Error fetching MCQs:', error);
      setLoading(false);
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

  const handleSubmit = async () => {
    if (!selectedAnswer) {
      alert('Please select an answer');
      return;
    }

    try {
      const response = await axios.post('/api/mcqs/submit', {
        mcqId: mcqs[currentIndex]._id,
        selectedAnswer
      });

      setFeedback(response.data);
    } catch (error) {
      console.error('Error submitting answer:', error);
    }
  };

  const handleNext = () => {
    if (currentIndex < mcqs.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedAnswer('');
      setFeedback(null);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setSelectedAnswer('');
      setFeedback(null);
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  const currentMCQ = mcqs[currentIndex];

  return (
    <div className="subject-page">
      <div className="subject-header">
        <h1>{subject?.name}</h1>
        <p>{subject?.description}</p>
      </div>

      <div className="tabs">
        <button 
          className={`tab ${activeTab === 'questions' ? 'active' : ''}`}
          onClick={() => setActiveTab('questions')}
        >
          Questions ({mcqs.length})
        </button>
        <button 
          className={`tab ${activeTab === 'notes' ? 'active' : ''}`}
          onClick={() => setActiveTab('notes')}
        >
          Notes ({notes.length})
        </button>
      </div>

      {activeTab === 'questions' && (
        <div className="mcq-section">
          {mcqs.length > 0 ? (
            <>
              <div className="question-nav">
                <span className="question-count">
                  Question {currentIndex + 1} of {mcqs.length}
                </span>
              </div>

              <div className="question-card">
                <h3>{currentMCQ?.question}</h3>

                <div className="options">
                  {['A', 'B', 'C', 'D'].map((option) => (
                    <div
                      key={option}
                      className={`option ${
                        selectedAnswer === option ? 'selected' : ''
                      } ${
                        feedback && feedback.correctAnswer === option ? 'correct' : ''
                      } ${
                        feedback && selectedAnswer === option && !feedback.isCorrect ? 'incorrect' : ''
                      }`}
                      onClick={() => !feedback && setSelectedAnswer(option)}
                    >
                      <span className="option-letter">{option}</span>
                      <span className="option-text">
                        {currentMCQ?.[`option${option}`]}
                      </span>
                    </div>
                  ))}
                </div>

                {feedback && (
                  <div className={`feedback ${feedback.isCorrect ? 'correct' : 'incorrect'}`}>
                    {feedback.isCorrect ? '✓ Correct!' : `✗ Incorrect. Correct answer: ${feedback.correctAnswer}`}
                  </div>
                )}

                <div className="question-actions">
                  <button 
                    onClick={handlePrevious} 
                    disabled={currentIndex === 0}
                    className="btn-secondary"
                  >
                    ← Previous
                  </button>

                  {!feedback ? (
                    <button onClick={handleSubmit} className="btn-primary">
                      Submit Answer
                    </button>
                  ) : (
                    <button 
                      onClick={handleNext} 
                      disabled={currentIndex === mcqs.length - 1}
                      className="btn-primary"
                    >
                      Next →
                    </button>
                  )}
                </div>
              </div>
            </>
          ) : (
            <p className="empty-message">No questions available for this subject yet.</p>
          )}
        </div>
      )}

      {activeTab === 'notes' && (
        <div className="notes-section">
          {notes.length > 0 ? (
            notes.map((note) => (
              <div key={note._id} className="note-card">
                <h3>{note.title}</h3>
                <p>{note.content}</p>
                {note.fileUrl && (
                  <a href={note.fileUrl} target="_blank" rel="noopener noreferrer" className="btn-link">
                    View File
                  </a>
                )}
              </div>
            ))
          ) : (
            <p className="empty-message">No notes available for this subject yet.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default Subject;

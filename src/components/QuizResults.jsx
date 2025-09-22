import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './QuizResults.css';

const QuizResults = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { score, totalQuestions, quizTitle } = location.state || {};

  const handleBackToDashboard = () => {
    navigate('/dashboard');
  };

  const handlePushNotification = () => {
    // Try to get user email from localStorage
    const userEmail = localStorage.getItem('userEmail');
    if (!userEmail) {
      alert('User email not found. Please log in again.');
      return;
    }
    // Simulate sending an email notification
    alert(`Push Notification sent to: ${userEmail}\nYour score: ${score}/${totalQuestions}`);
    // Here you would call your backend/email API
  };

  return (
    <div className="results-container">
      <div className="results-content">
        <h1 className="results-title">Quiz Results</h1>
        <h2 className="quiz-name">{quizTitle}</h2>
        <div className="score-display">
          <div className="score-circle">
            <span className="score-text">{score}</span>
            <span className="total-text">/{totalQuestions}</span>
          </div>
          <p className="score-label">Your Score</p>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginTop: '24px' }}>
          <button className="back-button" onClick={handleBackToDashboard}>
            Back to Dashboard
          </button>
          <button className="push-notification-button" onClick={handlePushNotification}>
            Push Notification
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuizResults; 
import React, { useState, useEffect } from 'react';
import { generateMotivationQuote } from '../../services/aiService';
import './MotivationQuote.css';

const MotivationQuote = () => {
  const [quote, setQuote] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadQuote();
  }, []);

  const loadQuote = async () => {
    setLoading(true);
    try {
      const newQuote = await generateMotivationQuote();
      setQuote(newQuote);
    } catch (error) {
      setQuote("The only bad workout is the one that didn't happen. Keep going! 💪");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="motivation-container">
      <div className="motivation-card">
        <h3 className="motivation-title">💬 Daily Motivation</h3>
        {loading ? (
          <div className="loading-quote">Loading inspiration...</div>
        ) : (
          <>
            <p className="motivation-quote">"{quote}"</p>
            <button className="refresh-btn" onClick={loadQuote}>
              🔄 New Quote
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default MotivationQuote;


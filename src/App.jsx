import React, { useState, useEffect } from 'react';
import UserForm from './components/UserForm/UserForm';
import PlanDisplay from './components/PlanDisplay/PlanDisplay';
import { generateFitnessPlan } from './services/aiService';
import './App.css';

function App() {
  const [userData, setUserData] = useState(null);
  const [planData, setPlanData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Load saved plan on mount
  useEffect(() => {
    const savedPlan = localStorage.getItem('fitnessPlan');
    if (savedPlan) {
      try {
        const data = JSON.parse(savedPlan);
        setUserData(data.userData);
        setPlanData(data.planData);
      } catch (err) {
        console.error('Error loading saved plan:', err);
      }
    }
  }, []);

  const handleFormSubmit = async (formData) => {
    setLoading(true);
    setError(null);
    setUserData(formData);

    try {
      const plan = await generateFitnessPlan(formData);
      setPlanData(plan);
    } catch (err) {
      setError(err.message || 'Failed to generate plan. Please try again.');
      console.error('Error generating plan:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleRegenerate = async () => {
    if (!userData) return;
    
    setLoading(true);
    setError(null);

    try {
      const plan = await generateFitnessPlan(userData);
      setPlanData(plan);
    } catch (err) {
      setError(err.message || 'Failed to regenerate plan. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setUserData(null);
    setPlanData(null);
    localStorage.removeItem('fitnessPlan');
  };

  return (
    <div className="app-container">
      {loading && (
        <div className="loading-overlay">
          <div className="loading-spinner">
            <div className="spinner"></div>
            <p>Generating your personalized fitness plan... 🤖</p>
          </div>
        </div>
      )}

      {error && (
        <div className="error-banner">
          <span>{error}</span>
          <button onClick={() => setError(null)}>×</button>
        </div>
      )}

      {!userData || !planData ? (
        <UserForm onSubmit={handleFormSubmit} />
      ) : (
        <div>
          <button className="btn-reset" onClick={handleReset}>
            ← Start Over
          </button>
          <PlanDisplay 
            planData={planData} 
            userData={userData}
            onRegenerate={handleRegenerate}
          />
        </div>
      )}
    </div>
  );
}

export default App;

import React, { useState } from 'react';
import WorkoutPlan from '../WorkoutPlan/WorkoutPlan';
import DietPlan from '../DietPlan/DietPlan';
import VoicePlayer from '../VoicePlayer/VoicePlayer';
import MotivationQuote from '../MotivationQuote/MotivationQuote';
import { exportPlanToPDF } from '../../services/pdfService';
import './PlanDisplay.css';

const PlanDisplay = ({ planData, userData, onRegenerate }) => {
  const [activeTab, setActiveTab] = useState('workout');
  const [voiceSection, setVoiceSection] = useState('all');

  const handleExportPDF = async () => {
    try {
      console.log('Exporting PDF...', { planData, userData });
      await exportPlanToPDF(planData, userData);
      alert('PDF exported successfully! Check your downloads folder.');
    } catch (error) {
      console.error('PDF Export Error:', error);
      alert(`Error exporting PDF: ${error.message || 'Please try again.'}`);
    }
  };

  const saveToLocalStorage = () => {
    const saveData = {
      planData,
      userData,
      timestamp: new Date().toISOString()
    };
    localStorage.setItem('fitnessPlan', JSON.stringify(saveData));
    alert('Plan saved to local storage!');
  };

  return (
    <div className="plan-display-container">
      <div className="plan-header">
        <h1>Your Personalized Fitness Plan</h1>
        <div className="plan-actions">
          <VoicePlayer planData={planData} section={voiceSection} />
          <select 
            className="voice-section-select"
            value={voiceSection}
            onChange={(e) => setVoiceSection(e.target.value)}
          >
            <option value="all">Read All</option>
            <option value="workout">Workout Only</option>
            <option value="diet">Diet Only</option>
          </select>
          <button className="btn-action" onClick={handleExportPDF}>
            📄 Export PDF
          </button>
          <button className="btn-action" onClick={saveToLocalStorage}>
            💾 Save Plan
          </button>
          <button className="btn-action btn-regenerate" onClick={onRegenerate}>
            🔄 Regenerate
          </button>
        </div>
      </div>

      <MotivationQuote />

      <div className="tabs">
        <button 
          className={`tab ${activeTab === 'workout' ? 'active' : ''}`}
          onClick={() => setActiveTab('workout')}
        >
          🏋️ Workout Plan
        </button>
        <button 
          className={`tab ${activeTab === 'diet' ? 'active' : ''}`}
          onClick={() => setActiveTab('diet')}
        >
          🥗 Diet Plan
        </button>
        <button 
          className={`tab ${activeTab === 'tips' ? 'active' : ''}`}
          onClick={() => setActiveTab('tips')}
        >
          💡 Tips & Advice
        </button>
      </div>

      <div className="tab-content">
        {activeTab === 'workout' && <WorkoutPlan workoutPlan={planData.workoutPlan} />}
        {activeTab === 'diet' && <DietPlan dietPlan={planData.dietPlan} />}
        {activeTab === 'tips' && (
          <div className="tips-container">
            <h2>💡 Tips & Advice</h2>
            <ul className="tips-list">
              {planData.tips.map((tip, idx) => (
                <li key={idx} className="tip-item">{tip}</li>
              ))}
            </ul>
            {planData.motivation && (
              <div className="motivation-message">
                <strong>💪 {planData.motivation}</strong>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default PlanDisplay;


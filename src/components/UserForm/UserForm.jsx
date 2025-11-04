import React, { useState } from 'react';
import './UserForm.css';

const UserForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: '',
    height: '',
    weight: '',
    fitnessGoals: [], // Changed to array for multiple selections
    includeCardio: false, // Separate cardio checkbox
    fitnessLevel: '',
    workoutLocation: '',
    dietaryPreference: '',
    medicalHistory: '',
    stressLevel: ''
  });

  const fitnessGoalOptions = [
    { value: 'weight-loss', label: 'Weight Loss / Fat Cut', conflicts: ['weight-gain'] },
    { value: 'weight-gain', label: 'Weight Gain', conflicts: ['weight-loss'] },
    { value: 'muscle-gain', label: 'Muscle Building / Bulking', conflicts: ['weight-loss'] },
    { value: 'maintain-weight', label: 'Maintain Current Weight', conflicts: ['weight-gain', 'weight-loss'] },
    { value: 'athletic-performance', label: 'Athletic Performance', conflicts: [] },
    { value: 'endurance', label: 'Improve Endurance', conflicts: [] },
    { value: 'flexibility', label: 'Flexibility & Mobility', conflicts: [] },
    { value: 'general-fitness', label: 'General Fitness', conflicts: [] },
    { value: 'strength', label: 'Strength Training', conflicts: [] },
    { value: 'body-recomposition', label: 'Body Recomposition (Muscle Gain + Fat Loss)', conflicts: ['weight-gain', 'weight-loss'] }
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (type === 'checkbox') {
      if (name === 'includeCardio') {
        setFormData(prev => ({
          ...prev,
          includeCardio: checked
        }));
      }
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleGoalToggle = (goalValue) => {
    setFormData(prev => {
      const currentGoals = [...prev.fitnessGoals];
      const goal = fitnessGoalOptions.find(g => g.value === goalValue);
      
      // Check if goal is already selected
      const isSelected = currentGoals.includes(goalValue);
      
      if (isSelected) {
        // Remove goal
        return {
          ...prev,
          fitnessGoals: currentGoals.filter(g => g !== goalValue)
        };
      } else {
        // Check for conflicts
        const conflictingGoals = currentGoals.filter(g => 
          goal.conflicts.includes(g)
        );
        
        if (conflictingGoals.length > 0) {
          alert(`Cannot select "${goal.label}" with "${conflictingGoals.map(cg => fitnessGoalOptions.find(g => g.value === cg)?.label).join(', ')}".\n\nPlease deselect conflicting goals first.`);
          return prev;
        }
        
        // Check if any selected goal conflicts with this goal
        const hasConflict = currentGoals.some(g => {
          const existingGoal = fitnessGoalOptions.find(opt => opt.value === g);
          return existingGoal?.conflicts.includes(goalValue);
        });
        
        if (hasConflict) {
          const conflictingOption = fitnessGoalOptions.find(g => g.value === currentGoals.find(cg => {
            const cgOption = fitnessGoalOptions.find(opt => opt.value === cg);
            return cgOption?.conflicts.includes(goalValue);
          }));
          alert(`Cannot select "${goal.label}" with "${conflictingOption?.label}".\n\nThese goals conflict with each other.`);
          return prev;
        }
        
        // Add goal
        return {
          ...prev,
          fitnessGoals: [...currentGoals, goalValue]
        };
      }
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate at least one fitness goal is selected
    if (formData.fitnessGoals.length === 0) {
      alert('Please select at least one fitness goal.');
      return;
    }
    
    onSubmit(formData);
  };

  return (
    <div className="user-form-container">
      <h2 className="form-title">Tell Us About Yourself</h2>
      <form onSubmit={handleSubmit} className="fitness-form">
        <div className="form-row">
          <div className="form-group">
            <label>Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="form-control"
            />
          </div>
          <div className="form-group">
            <label>Age *</label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              required
              min="1"
              max="120"
              className="form-control"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Gender *</label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              required
              className="form-control"
            >
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div className="form-group">
            <label>Height (cm) *</label>
            <input
              type="number"
              name="height"
              value={formData.height}
              onChange={handleChange}
              required
              min="100"
              max="250"
              className="form-control"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Weight (kg) *</label>
            <input
              type="number"
              name="weight"
              value={formData.weight}
              onChange={handleChange}
              required
              min="20"
              max="300"
              className="form-control"
            />
          </div>
        </div>

        <div className="form-group goals-section">
          <label>Fitness Goals * (Select one or more)</label>
          <div className="goals-grid">
            {fitnessGoalOptions.map(goal => (
              <label key={goal.value} className="goal-checkbox">
                <input
                  type="checkbox"
                  checked={formData.fitnessGoals.includes(goal.value)}
                  onChange={() => handleGoalToggle(goal.value)}
                />
                <span>{goal.label}</span>
              </label>
            ))}
          </div>
          {formData.fitnessGoals.length === 0 && (
            <small className="error-text">Please select at least one goal</small>
          )}
        </div>

        <div className="form-group">
          <label className="cardio-checkbox-label">
            <input
              type="checkbox"
              name="includeCardio"
              checked={formData.includeCardio}
              onChange={handleChange}
            />
            <span>Include Cardio Training</span>
          </label>
          <small className="help-text">Cardio can be combined with any fitness goal</small>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Fitness Level *</label>
            <select
              name="fitnessLevel"
              value={formData.fitnessLevel}
              onChange={handleChange}
              required
              className="form-control"
            >
              <option value="">Select Level</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>
          <div className="form-group">
            <label>Workout Location *</label>
            <select
              name="workoutLocation"
              value={formData.workoutLocation}
              onChange={handleChange}
              required
              className="form-control"
            >
              <option value="">Select Location</option>
              <option value="home">Home</option>
              <option value="gym">Gym</option>
              <option value="outdoor">Outdoor</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Dietary Preference *</label>
            <select
              name="dietaryPreference"
              value={formData.dietaryPreference}
              onChange={handleChange}
              required
              className="form-control"
            >
              <option value="">Select Preference</option>
              <option value="vegetarian">Vegetarian</option>
              <option value="non-vegetarian">Non-Vegetarian</option>
              <option value="vegan">Vegan</option>
              <option value="keto">Keto</option>
              <option value="paleo">Paleo</option>
            </select>
          </div>
          <div className="form-group">
            <label>Stress Level</label>
            <select
              name="stressLevel"
              value={formData.stressLevel}
              onChange={handleChange}
              className="form-control"
            >
              <option value="">Select Level</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label>Medical History (Optional)</label>
          <textarea
            name="medicalHistory"
            value={formData.medicalHistory}
            onChange={handleChange}
            rows="3"
            className="form-control"
            placeholder="Any medical conditions, injuries, or restrictions..."
          />
        </div>

        <button type="submit" className="btn-generate">
          Generate My Fitness Plan 🚀
        </button>
      </form>
    </div>
  );
};

export default UserForm;


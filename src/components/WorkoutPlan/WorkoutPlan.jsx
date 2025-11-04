import React, { useState } from 'react';
import { generateImage } from '../../services/imageService';
import './WorkoutPlan.css';

const WorkoutPlan = ({ workoutPlan }) => {
  const [selectedExercise, setSelectedExercise] = useState(null);
  const [loadingImage, setLoadingImage] = useState(false);

  const handleExerciseClick = async (exerciseName) => {
    setLoadingImage(true);
    setSelectedExercise(exerciseName);
    
    try {
      const imageUrl = await generateImage(`realistic image of ${exerciseName} exercise, fitness, gym, professional photography`);
      setSelectedExercise({ name: exerciseName, image: imageUrl });
    } catch (error) {
      console.error('Error generating image:', error);
    } finally {
      setLoadingImage(false);
    }
  };

  const closeImageModal = () => {
    setSelectedExercise(null);
  };

  const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

  return (
    <div className="workout-plan-container">
      <h2 className="section-title">🏋️ Your Workout Plan</h2>
      
      <div className="workout-grid">
        {days.map(day => {
          const dayData = workoutPlan[day];
          const dayName = day.charAt(0).toUpperCase() + day.slice(1);
          
          return (
            <div key={day} className="workout-day-card">
              <h3 className="day-name">{dayName}</h3>
              {typeof dayData === 'string' ? (
                <p className="rest-day">{dayData}</p>
              ) : (
                <div className="exercises-list">
                  {dayData.exercises.map((exercise, idx) => (
                    <div
                      key={idx}
                      className="exercise-item"
                      onClick={() => handleExerciseClick(exercise.name)}
                    >
                      <div className="exercise-name">{exercise.name}</div>
                      <div className="exercise-details">
                        <span>{exercise.sets} sets</span>
                        <span>×</span>
                        <span>{exercise.reps}</span>
                        {exercise.rest && <span className="rest-time">Rest: {exercise.rest}</span>}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {selectedExercise && (
        <div className="image-modal" onClick={closeImageModal}>
          <div className="image-modal-content" onClick={e => e.stopPropagation()}>
            <button className="close-btn" onClick={closeImageModal}>×</button>
            {loadingImage ? (
              <div className="loading">Generating image...</div>
            ) : (
              <>
                <h3>{selectedExercise.name}</h3>
                <img src={selectedExercise.image} alt={selectedExercise.name} />
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default WorkoutPlan;


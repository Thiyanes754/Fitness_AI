import React, { useState } from 'react';
import { generateImage } from '../../services/imageService';
import './DietPlan.css';

const DietPlan = ({ dietPlan }) => {
  const [selectedMeal, setSelectedMeal] = useState(null);
  const [loadingImage, setLoadingImage] = useState(false);

  const handleMealClick = async (mealName) => {
    setLoadingImage(true);
    setSelectedMeal(mealName);
    
    try {
      const imageUrl = await generateImage(`delicious ${mealName} food, professional food photography, high quality`);
      setSelectedMeal({ name: mealName, image: imageUrl });
    } catch (error) {
      console.error('Error generating image:', error);
    } finally {
      setLoadingImage(false);
    }
  };

  const closeImageModal = () => {
    setSelectedMeal(null);
  };

  return (
    <div className="diet-plan-container">
      <h2 className="section-title">🥗 Your Diet Plan</h2>
      
      <div className="diet-grid">
        <div className="meal-card" onClick={() => handleMealClick(dietPlan.breakfast.meal)}>
          <h3>🌅 Breakfast</h3>
          <div className="meal-name">{dietPlan.breakfast.meal}</div>
          <div className="meal-info">
            <div className="calories">Calories: {dietPlan.breakfast.calories}</div>
            <div className="macros">{dietPlan.breakfast.macros}</div>
          </div>
        </div>

        <div className="meal-card" onClick={() => handleMealClick(dietPlan.lunch.meal)}>
          <h3>☀️ Lunch</h3>
          <div className="meal-name">{dietPlan.lunch.meal}</div>
          <div className="meal-info">
            <div className="calories">Calories: {dietPlan.lunch.calories}</div>
            <div className="macros">{dietPlan.lunch.macros}</div>
          </div>
        </div>

        <div className="meal-card" onClick={() => handleMealClick(dietPlan.dinner.meal)}>
          <h3>🌙 Dinner</h3>
          <div className="meal-name">{dietPlan.dinner.meal}</div>
          <div className="meal-info">
            <div className="calories">Calories: {dietPlan.dinner.calories}</div>
            <div className="macros">{dietPlan.dinner.macros}</div>
          </div>
        </div>

        {dietPlan.snacks && dietPlan.snacks.length > 0 && (
          <div className="snacks-card">
            <h3>🍎 Snacks</h3>
            <div className="snacks-list">
              {dietPlan.snacks.map((snack, idx) => (
                <div key={idx} className="snack-item" onClick={() => handleMealClick(snack.item)}>
                  <div className="snack-name">{snack.item}</div>
                  <div className="snack-calories">{snack.calories} calories</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {selectedMeal && (
        <div className="image-modal" onClick={closeImageModal}>
          <div className="image-modal-content" onClick={e => e.stopPropagation()}>
            <button className="close-btn" onClick={closeImageModal}>×</button>
            {loadingImage ? (
              <div className="loading">Generating image...</div>
            ) : (
              <>
                <h3>{selectedMeal.name}</h3>
                <img src={selectedMeal.image} alt={selectedMeal.name} />
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default DietPlan;


import axios from 'axios';

// AI Service for generating workout and diet plans
const AI_API_KEY = import.meta.env.VITE_AI_API_KEY || '';
const AI_API_URL = import.meta.env.VITE_AI_API_URL || 'https://api.openai.com/v1/chat/completions';

export const generateFitnessPlan = async (userData) => {
  try {
    // Format fitness goals for prompt
    const goalsList = Array.isArray(userData.fitnessGoals) 
      ? userData.fitnessGoals.join(', ') 
      : userData.fitnessGoal || 'General Fitness';
    const cardioNote = userData.includeCardio ? 'YES - Include cardio training in the plan' : 'No specific cardio requirement';

    const prompt = `You are an expert fitness coach and nutritionist. Create a personalized fitness plan for the following user:

Name: ${userData.name}
Age: ${userData.age}
Gender: ${userData.gender}
Height: ${userData.height} cm
Weight: ${userData.weight} kg
Fitness Goals: ${goalsList}
Include Cardio: ${cardioNote}
Fitness Level: ${userData.fitnessLevel}
Workout Location: ${userData.workoutLocation}
Dietary Preference: ${userData.dietaryPreference}
${userData.stressLevel ? `Stress Level: ${userData.stressLevel}` : ''}
${userData.medicalHistory ? `Medical History: ${userData.medicalHistory}` : ''}

IMPORTANT GUIDELINES:

1. FITNESS GOALS ANALYSIS:
   - If "Muscle Building/Bulking" is selected: Focus on progressive overload, compound movements, higher protein intake, strength training. Can combine with cardio if requested.
   - If "Weight Loss/Fat Cut" is selected: Focus on calorie deficit, higher protein to preserve muscle, combination of strength training and cardio.
   - If "Body Recomposition" is selected: Balance between muscle gain and fat loss - moderate calorie deficit with high protein, strength training + moderate cardio.
   - If "Weight Gain" is selected: Calorie surplus, strength training, minimal cardio, focus on muscle building.
   - If multiple goals selected: Create a balanced plan that addresses all selected goals appropriately.
   - If cardio is requested: Include cardio sessions (running, cycling, HIIT, etc.) 2-4 times per week depending on other goals.

2. WORKOUT INTENSITY BASED ON STRESS LEVEL:
   - High Stress: Use LIGHT to MODERATE intensity only. Include more rest days, longer rest periods (90-120s), focus on gentle exercises like yoga, stretching, light walking, meditation. Avoid high-intensity exercises like burpees, heavy lifting, or HIIT.
   - Medium Stress: Use MODERATE intensity. Balanced workout with moderate rest periods (60-90s). Mix of strength and cardio but not too intense.
   - Low Stress: Can handle HIGHER intensity workouts. More challenging exercises, shorter rest periods (45-60s), higher volume. Can include HIIT, heavy lifting, intense cardio.

3. DIET PLAN ADJUSTMENTS:
   - Weight Loss/Fat Cut: Create a calorie deficit diet (maintain protein high to preserve muscle).
   - Muscle Gain/Bulking: Create a calorie surplus diet with high protein (1.6-2.2g per kg body weight).
   - Body Recomposition: Moderate calorie deficit or maintenance with very high protein (2-2.5g per kg).
   - Weight Gain: Calorie surplus with balanced macros, higher carbs and fats.

Adjust workout intensity, exercise selection, sets, reps, rest time, number of rest days, and diet plan based on their stress level AND selected fitness goals. High stress = easier workouts, low stress = harder workouts.

Please provide a comprehensive plan in the following JSON format:
{
  "workoutPlan": {
    "monday": { "exercises": [{"name": "", "sets": "", "reps": "", "rest": ""}] },
    "tuesday": { "exercises": [{"name": "", "sets": "", "reps": "", "rest": ""}] },
    "wednesday": { "exercises": [{"name": "", "sets": "", "reps": "", "rest": ""}] },
    "thursday": { "exercises": [{"name": "", "sets": "", "reps": "", "rest": ""}] },
    "friday": { "exercises": [{"name": "", "sets": "", "reps": "", "rest": ""}] },
    "saturday": { "exercises": [{"name": "", "sets": "", "reps": "", "rest": ""}] },
    "sunday": "Rest Day"
  },
  "dietPlan": {
    "breakfast": {"meal": "", "calories": "", "macros": ""},
    "lunch": {"meal": "", "calories": "", "macros": ""},
    "dinner": {"meal": "", "calories": "", "macros": ""},
    "snacks": [{"item": "", "calories": ""}]
  },
  "tips": ["tip1", "tip2", "tip3"],
  "motivation": "motivational message"
}

Make it realistic and suitable for their fitness level, location, AND stress level (workout intensity must match stress level).`;

    const response = await axios.post(
      AI_API_URL,
      {
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are an expert fitness coach. Always respond with valid JSON only, no additional text.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 2000
      },
      {
        headers: {
          'Authorization': `Bearer ${AI_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    const content = response.data.choices[0].message.content;
    // Try to extract JSON from response
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    throw new Error('Invalid response format');
  } catch (error) {
    console.error('AI Service Error:', error);
    // Fallback to mock data for development
    return generateMockPlan(userData);
  }
};

const generateMockPlan = (userData) => {
  // Adjust workout intensity based on stress level and goals
  const stressLevel = userData.stressLevel || 'medium';
  const fitnessGoals = Array.isArray(userData.fitnessGoals) ? userData.fitnessGoals : 
                      (userData.fitnessGoal ? [userData.fitnessGoal] : ['general-fitness']);
  const includeCardio = userData.includeCardio || false;
  
  // Determine workout focus based on goals
  const hasWeightLoss = fitnessGoals.includes('weight-loss');
  const hasMuscleGain = fitnessGoals.includes('muscle-gain');
  const hasWeightGain = fitnessGoals.includes('weight-gain');
  const hasBodyRecomp = fitnessGoals.includes('body-recomposition');
  
  let workoutPlan;
  
  // Base workout structure based on stress level
  if (stressLevel === 'high') {
    // High stress = Lighter workouts, more rest (regardless of goals)
    workoutPlan = {
      monday: {
        exercises: [
          { name: 'Gentle Walking', sets: '1', reps: '15-20 min', rest: 'N/A' },
          { name: 'Light Stretching', sets: '1', reps: '10 min', rest: 'N/A' },
          { name: 'Deep Breathing', sets: '1', reps: '5 min', rest: 'N/A' }
        ]
      },
      tuesday: 'Rest Day',
      wednesday: {
        exercises: [
          { name: 'Yoga/Pilates', sets: '1', reps: '20-30 min', rest: 'N/A' },
          { name: 'Light Meditation', sets: '1', reps: '10 min', rest: 'N/A' }
        ]
      },
      thursday: {
        exercises: [
          { name: 'Gentle Swimming/Walking', sets: '1', reps: '20 min', rest: 'N/A' },
          { name: 'Stretching', sets: '1', reps: '10 min', rest: 'N/A' }
        ]
      },
      friday: 'Rest Day',
      saturday: {
        exercises: [
          { name: 'Light Bodyweight Exercises', sets: '2', reps: '8-10', rest: '90s' },
          { name: 'Yoga Flow', sets: '1', reps: '15 min', rest: 'N/A' }
        ]
      },
      sunday: 'Rest Day'
    };
  } else if (stressLevel === 'low') {
    // Low stress = Higher intensity workouts
    workoutPlan = {
      monday: {
        exercises: [
          { name: 'Push-ups', sets: '4', reps: '15-20', rest: '45s' },
          { name: 'Squats', sets: '4', reps: '15-20', rest: '45s' },
          { name: 'Burpees', sets: '3', reps: '10-12', rest: '60s' },
          { name: 'Plank', sets: '3', reps: '60-90s', rest: '45s' }
        ]
      },
      tuesday: {
        exercises: includeCardio || hasWeightLoss ? [
          { name: 'HIIT Cardio', sets: '1', reps: '25-30 min', rest: 'N/A' },
          { name: 'Mountain Climbers', sets: '4', reps: '25', rest: '45s' }
        ] : [
          { name: 'Strength Training - Upper Body', sets: '4', reps: '8-12', rest: '60s' }
        ]
      },
      wednesday: {
        exercises: [
          { name: 'Lunges', sets: '4', reps: '12 each leg', rest: '45s' },
          { name: 'Jumping Jacks', sets: '4', reps: '30-40', rest: '45s' },
          { name: 'Sit-ups', sets: '4', reps: '20-25', rest: '45s' }
        ]
      },
      thursday: {
        exercises: [
          { name: 'Running/Jogging', sets: '1', reps: '30-40 min', rest: 'N/A' }
        ]
      },
      friday: {
        exercises: [
          { name: 'Full Body Circuit', sets: '3', reps: '15-20 each', rest: '60s' },
          { name: 'Cardio Burst', sets: '3', reps: '5 min', rest: '90s' }
        ]
      },
      saturday: {
        exercises: [
          { name: 'Active Recovery - Yoga/Stretching', sets: '1', reps: '30 min', rest: 'N/A' }
        ]
      },
      sunday: 'Rest Day'
    };
  } else {
    // Medium stress = Moderate intensity (default)
    workoutPlan = {
      monday: {
        exercises: [
          { name: 'Push-ups', sets: '3', reps: '10-15', rest: '60s' },
          { name: 'Squats', sets: '3', reps: '12-15', rest: '60s' },
          { name: 'Plank', sets: '3', reps: '30-60s', rest: '45s' }
        ]
      },
      tuesday: {
        exercises: [
          { name: 'Walking/Jogging', sets: '1', reps: '20-30 min', rest: 'N/A' },
          { name: 'Stretching', sets: '1', reps: '10-15 min', rest: 'N/A' }
        ]
      },
      wednesday: {
        exercises: [
          { name: 'Lunges', sets: '3', reps: '10 each leg', rest: '60s' },
          { name: 'Jumping Jacks', sets: '3', reps: '20-25', rest: '60s' },
          { name: 'Mountain Climbers', sets: '3', reps: '15-20', rest: '60s' }
        ]
      },
      thursday: 'Rest Day',
      friday: {
        exercises: [
          { name: 'Moderate Cardio', sets: '1', reps: '25 min', rest: 'N/A' },
          { name: 'Bodyweight Exercises', sets: '3', reps: '12-15', rest: '60s' }
        ]
      },
      saturday: {
        exercises: [
          { name: 'Yoga/Stretching', sets: '1', reps: '20-30 min', rest: 'N/A' }
        ]
      },
      sunday: 'Rest Day'
    };
  }
  
  return {
    workoutPlan,
    dietPlan: {
      breakfast: {
        meal: userData.dietaryPreference === 'vegetarian' 
          ? 'Oats with fruits and nuts' 
          : 'Scrambled eggs with whole grain toast',
        calories: '300-400',
        macros: 'Carbs: 40g, Protein: 20g, Fats: 10g'
      },
      lunch: {
        meal: userData.dietaryPreference === 'vegetarian'
          ? 'Quinoa salad with vegetables'
          : 'Grilled chicken with brown rice',
        calories: '500-600',
        macros: 'Carbs: 60g, Protein: 35g, Fats: 15g'
      },
      dinner: {
        meal: userData.dietaryPreference === 'vegetarian'
          ? 'Lentil curry with roti'
          : 'Salmon with sweet potato',
        calories: '450-550',
        macros: 'Carbs: 50g, Protein: 30g, Fats: 12g'
      },
      snacks: [
        { item: 'Fruits (Apple/Banana)', calories: '100-150' },
        { item: 'Nuts (Almonds/Walnuts)', calories: '150-200' }
      ]
    },
    tips: stressLevel === 'high' ? [
      'Stay hydrated - drink at least 8-10 glasses of water daily',
      'Get 7-8 hours of quality sleep - crucial for stress recovery',
      'Practice deep breathing and meditation to manage stress',
      'Focus on gentle exercises - avoid pushing yourself too hard',
      'Listen to your body and take rest days when needed'
    ] : stressLevel === 'low' ? [
      'Stay hydrated - drink at least 8-10 glasses of water daily',
      'Get 7-8 hours of quality sleep',
      'Since stress is low, you can push harder in workouts',
      'Maintain good form even during high-intensity exercises',
      'Allow proper recovery between intense sessions'
    ] : [
      'Stay hydrated - drink at least 8-10 glasses of water daily',
      'Get 7-8 hours of quality sleep',
      'Start slow and gradually increase intensity',
      'Balance workout intensity with recovery time',
      'Listen to your body and adjust as needed'
    ],
    motivation: stressLevel === 'high' 
      ? `Hey ${userData.name}! Remember, taking care of yourself during stressful times is important. Gentle movement is still progress! 🧘`
      : `Hey ${userData.name}! Every journey begins with a single step. You've got this! 💪`
  };
};

export const generateMotivationQuote = async () => {
  try {
    const response = await axios.post(
      AI_API_URL,
      {
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'user',
            content: 'Give me a short, inspiring fitness motivation quote (one sentence only).'
          }
        ],
        temperature: 0.8,
        max_tokens: 50
      },
      {
        headers: {
          'Authorization': `Bearer ${AI_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );
    return response.data.choices[0].message.content.trim();
  } catch (error) {
    return "The only bad workout is the one that didn't happen. Keep going! 💪";
  }
};


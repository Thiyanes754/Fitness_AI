import React, { useState } from 'react';
import { generateVoice, speakText } from '../../services/voiceService';
import './VoicePlayer.css';

const VoicePlayer = ({ planData, section = 'all' }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [audio, setAudio] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getTextForSection = (section) => {
    let text = '';

    if (section === 'all' || section === 'workout') {
      text += 'Your Workout Plan. ';
      const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
      days.forEach(day => {
        const dayData = planData.workoutPlan[day];
        const dayName = day.charAt(0).toUpperCase() + day.slice(1);
        text += `${dayName}. `;
        
        if (typeof dayData === 'string') {
          text += `${dayData}. `;
        } else if (dayData && dayData.exercises) {
          dayData.exercises.forEach(ex => {
            text += `${ex.name}. ${ex.sets} sets of ${ex.reps}. Rest ${ex.rest}. `;
          });
        }
      });
    }

    if (section === 'all' || section === 'diet') {
      text += 'Your Diet Plan. ';
      text += `Breakfast. ${planData.dietPlan.breakfast.meal}. ${planData.dietPlan.breakfast.calories} calories. `;
      text += `Lunch. ${planData.dietPlan.lunch.meal}. ${planData.dietPlan.lunch.calories} calories. `;
      text += `Dinner. ${planData.dietPlan.dinner.meal}. ${planData.dietPlan.dinner.calories} calories. `;
      
      if (planData.dietPlan.snacks) {
        text += 'Snacks. ';
        planData.dietPlan.snacks.forEach(snack => {
          text += `${snack.item}. ${snack.calories} calories. `;
        });
      }
    }

    if (planData.tips && planData.tips.length > 0) {
      text += 'Tips. ';
      planData.tips.forEach(tip => {
        text += `${tip}. `;
      });
    }

    return text;
  };

  const handlePlay = async () => {
    if (isPlaying) {
      // Stop playback
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
      }
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
      setIsPlaying(false);
      return;
    }

    setLoading(true);
    setError(null);
    setIsPlaying(true);

    try {
      const text = getTextForSection(section);
      
      // Try ElevenLabs first
      try {
        const audioUrl = await generateVoice(text);
        if (audioUrl) {
          const audioElement = new Audio(audioUrl);
          audioElement.onended = () => setIsPlaying(false);
          audioElement.onerror = () => {
            throw new Error('Audio playback failed');
          };
          setAudio(audioElement);
          await audioElement.play();
          setLoading(false);
          return;
        }
      } catch (voiceError) {
        console.log('ElevenLabs failed, using browser TTS');
      }

      // Fallback to browser TTS
      const utterance = speakText(text);
      if (utterance) {
        utterance.onend = () => setIsPlaying(false);
        utterance.onerror = () => {
          setIsPlaying(false);
          setError('Voice playback failed');
        };
      } else {
        throw new Error('Voice synthesis not supported');
      }
    } catch (err) {
      setError(err.message);
      setIsPlaying(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="voice-player-container">
      <button 
        className={`voice-btn ${isPlaying ? 'playing' : ''}`}
        onClick={handlePlay}
        disabled={loading}
      >
        {loading ? (
          '🔄 Generating...'
        ) : isPlaying ? (
          '⏸️ Stop Reading'
        ) : (
          '🔊 Read My Plan'
        )}
      </button>
      {error && <div className="voice-error">{error}</div>}
    </div>
  );
};

export default VoicePlayer;


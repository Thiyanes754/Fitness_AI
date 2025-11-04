import axios from 'axios';

const IMAGE_API_KEY = import.meta.env.VITE_IMAGE_API_KEY || '';
const IMAGE_API_URL = import.meta.env.VITE_IMAGE_API_URL || 'https://api.openai.com/v1/images/generations';

export const generateImage = async (prompt) => {
  try {
    // Try OpenAI DALL-E
    if (IMAGE_API_KEY && IMAGE_API_URL.includes('openai')) {
      const response = await axios.post(
        IMAGE_API_URL,
        {
          prompt: prompt,
          n: 1,
          size: '512x512',
          response_format: 'url'
        },
        {
          headers: {
            'Authorization': `Bearer ${IMAGE_API_KEY}`,
            'Content-Type': 'application/json'
          }
        }
      );
      return response.data.data[0].url;
    }

    // Try Replicate
    if (IMAGE_API_KEY && IMAGE_API_URL.includes('replicate')) {
      const response = await axios.post(
        'https://api.replicate.com/v1/predictions',
        {
          version: 'stability-ai/stable-diffusion',
          input: { prompt: prompt }
        },
        {
          headers: {
            'Authorization': `Token ${IMAGE_API_KEY}`,
            'Content-Type': 'application/json'
          }
        }
      );
      // Poll for result
      return await pollReplicateResult(response.data.id, IMAGE_API_KEY);
    }

    // Fallback: Return placeholder or unsplash image
    return `https://source.unsplash.com/512x512/?${encodeURIComponent(prompt)}`;
  } catch (error) {
    console.error('Image generation error:', error);
    // Fallback to unsplash
    return `https://source.unsplash.com/512x512/?${encodeURIComponent(prompt)}`;
  }
};

const pollReplicateResult = async (predictionId, apiKey) => {
  let attempts = 0;
  const maxAttempts = 30;
  
  while (attempts < maxAttempts) {
    try {
      const response = await axios.get(
        `https://api.replicate.com/v1/predictions/${predictionId}`,
        {
          headers: {
            'Authorization': `Token ${apiKey}`
          }
        }
      );
      
      if (response.data.status === 'succeeded') {
        return response.data.output[0];
      } else if (response.data.status === 'failed') {
        throw new Error('Image generation failed');
      }
      
      await new Promise(resolve => setTimeout(resolve, 1000));
      attempts++;
    } catch (error) {
      throw error;
    }
  }
  
  throw new Error('Image generation timeout');
};


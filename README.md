# 💪 AI Fitness Coach App

An AI-powered fitness assistant built using **React + Vite** that generates **personalized workout and diet plans** using LLMs.

## 🚀 Features

- ✅ User input form with all required fields
- ✅ AI-powered workout and diet plan generation
- ✅ Voice features (ElevenLabs TTS + Browser fallback)
- ✅ Image generation for exercises and meals
- ✅ PDF export functionality
- ✅ Local storage to save plans
- ✅ Regenerate plan option
- ✅ Daily motivation quotes
- ✅ Beautiful UI with Bootstrap

## 🛠️ Tech Stack

- **Frontend**: React + Vite
- **Styling**: Bootstrap + Custom CSS
- **AI APIs**: OpenAI / Gemini / Claude (configurable)
- **Voice**: ElevenLabs TTS
- **Images**: OpenAI DALL-E / Replicate
- **PDF**: jsPDF

## 📦 Installation

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file in root directory:
```env
# AI API Configuration
VITE_AI_API_KEY=your_openai_api_key_here
VITE_AI_API_URL=https://api.openai.com/v1/chat/completions

# ElevenLabs Voice
VITE_ELEVENLABS_API_KEY=your_elevenlabs_api_key_here
VITE_ELEVENLABS_VOICE_ID=your_voice_id_here

# Image Generation
VITE_IMAGE_API_KEY=your_openai_api_key_here
VITE_IMAGE_API_URL=https://api.openai.com/v1/images/generations
```

3. Run the app:
```bash
npm run dev
```

## 🔧 Configuration

### AI API Setup

The app supports multiple AI providers:

- **OpenAI**: Set `VITE_AI_API_KEY` and `VITE_AI_API_URL`
- **Gemini**: Update `aiService.js` to use Gemini API
- **Claude**: Update `aiService.js` to use Claude API

### Voice Setup

- **ElevenLabs**: Get API key from [ElevenLabs](https://elevenlabs.io)
- **Fallback**: Uses browser's built-in SpeechSynthesis API

### Image Generation

- **OpenAI DALL-E**: Default option
- **Replicate**: Update `imageService.js` to use Replicate
- **Fallback**: Uses Unsplash placeholder images

## 📝 Usage

1. Fill out the user form with your details
2. Click "Generate My Fitness Plan"
3. View your personalized workout and diet plan
4. Use voice feature to listen to your plan
5. Click on exercises/meals to see AI-generated images
6. Export to PDF or save to local storage
7. Regenerate plan anytime

## 🎯 Features in Detail

### User Input Form
- Name, Age, Gender
- Height & Weight
- Fitness Goal (Weight Loss, Muscle Gain, etc.)
- Fitness Level (Beginner/Intermediate/Advanced)
- Workout Location (Home/Gym/Outdoor)
- Dietary Preferences (Veg/Non-Veg/Vegan/Keto)
- Medical History & Stress Level

### AI Plan Generation
- Dynamic workout plans with sets, reps, rest time
- Personalized diet plans with calories and macros
- AI tips and motivational messages

### Voice Features
- Read entire plan or specific sections
- ElevenLabs TTS for high-quality voice
- Browser TTS as fallback

### Image Generation
- Click on exercise/meal to see AI-generated image
- Realistic gym and food photography

## 🚀 Deployment

### Vercel
```bash
npm run build
vercel deploy
```

### Netlify
```bash
npm run build
netlify deploy --prod
```

## 📄 License

MIT

---

**Note**: Make sure to add your API keys in `.env` file before running the app. The app includes fallback mock data for development purposes.

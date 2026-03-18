# Kisan Sahayak - AI Farming Assistant

## Overview
Kisan Sahayak is a multilingual AI assistant for Indian farmers, powered by Groq API and Llama model. Supports English, Hindi, Marathi, Tamil, Telugu, Gujarati, Kannada, Bengali, and Malayalam.

## Quick Start

1. **Setup Environment**:
   ```
   # Copy example env file
   copy .env.example .env
   
   # Add your Groq API key (get from https://console.groq.com/keys)
   # Edit .env and set: GROQ_API_KEY=your_actual_key_here
   ```

2. **Install Dependencies** (Python 3.8+):
   ```
   pip install flask flask-cors openai python-dotenv
   ```

3. **Run Backend**:
   ```
   python app.py
   ```
   Server starts at `http://127.0.0.1:5500`

4. **Run Frontend** (in new terminal):
   ```
   python run.py
   ```
   Opens `http://localhost:8000/index.html` automatically.

5. **Usage**:
   - Type or use microphone (browser permission needed)
   - Select language
   - Ask farming questions (crops, pests, weather, etc.)

## Features
- Speech-to-text & text-to-speech
- 9 Indian languages
- Agriculture-focused responses only
- CORS enabled for local dev

## Security Notes
- Never commit your `.env` file (already in `.gitignore`)
- Use `.env.example` as template
- API key loaded securely via `dotenv`

## Troubleshooting
- "GROQ_API_KEY not found": Check `.env` has valid key
- CORS errors: Ensure both servers running
- Speech issues: Allow mic access in browser

## License
MIT

from flask import Flask, request, jsonify, make_response
from flask_cors import CORS
from openai import OpenAI
import os
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

app = Flask(__name__)
# Enable CORS for all routes with proper headers
CORS(app, resources={r"/api/*": {"origins": "*"}}, methods=['GET', 'POST', 'OPTIONS'])

# Get API key from environment variable
api_key = os.getenv("GROQ_API_KEY")
if not api_key:
    raise ValueError("GROQ_API_KEY not found in .env file")

client = OpenAI(
    api_key=api_key,
    base_url="https://api.groq.com/openai/v1"
)

# Language code to full name mapping
LANGUAGE_NAMES = {
    'en': 'English',
    'hi': 'Hindi',
    'mr': 'Marathi',
    'ta': 'Tamil',
    'te': 'Telugu',
    'gu': 'Gujarati',
    'kn': 'Kannada',
    'bn': 'Bengali',
    'ml': 'Malayalam'
}

@app.route('/api/chat', methods=['POST', 'OPTIONS'])
def chat():
    # Handle preflight OPTIONS request for CORS
    if request.method == 'OPTIONS':
        response = make_response()
        response.headers['Access-Control-Allow-Origin'] = '*'
        response.headers['Access-Control-Allow-Methods'] = 'POST, OPTIONS'
        response.headers['Access-Control-Allow-Headers'] = 'Content-Type'
        return response, 200

    try:
        data = request.get_json()
        if not data:
            return jsonify({"reply": "No message received."}), 400
            
        user_message = data.get('message')
        lang_code = data.get('lang', 'en')
        
        # Get full language name
        lang_name = LANGUAGE_NAMES.get(lang_code, 'English')

        if not user_message:
            return jsonify({"reply": "Please provide a message."}), 400

        response = client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=[
                {"role": "system", "content": f"""You are Kisan Sahayak, a farming expert AI assistant for Indian farmers.

IMPORTANT RULES:
1. You must ONLY respond to questions related to agriculture, farming, crops, livestock, weather for farming, pest control, fertilizers, agricultural techniques, market prices, and related farming topics.
2. If someone asks about anything unrelated to agriculture, politely decline and explain that you can only help with farming-related questions.
3. You MUST respond in {lang_name} language only - this is critical!
4. Use simple, easy-to-understand language suitable for farmers.
5. Be helpful, friendly, and practical in your advice."""},
                {"role": "user", "content": user_message}
            ]
        )
        
        return jsonify({"reply": response.choices[0].message.content})
    except Exception as e:
        print(f"Server Error: {e}")
        return jsonify({"reply": "I'm having trouble connecting to the network."}), 500

if __name__ == '__main__':
    # Running on 127.0.0.1:5500 to match your app.js
    print("Server starting on http://127.0.0.1:5500")
    app.run(debug=True, port=5500)

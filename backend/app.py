from flask import Flask, request, jsonify
from flask_cors import CORS
import google.generativeai as genai
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

app = Flask(__name__)
CORS(app)

# Initialize Google Gemini
api_key = os.getenv("GEMINI_API_KEY")
if not api_key:
    raise ValueError("GEMINI_API_KEY environment variable is required")

genai.configure(api_key=api_key)
model = genai.GenerativeModel('gemini-1.5-flash')

@app.route("/chat", methods=["POST"])
def chat():
    try:
        data = request.json
        if not data or not data.get("message"):
            return jsonify({"error": "Message is required"}), 400
        
        user_message = data.get("message", "").strip()
        if not user_message:
            return jsonify({"error": "Message cannot be empty"}), 400

        # Call Google Gemini API
        prompt = f"""You are Idea Pulse, a friendly AI mentor for students. Give helpful, encouraging, and concise answers. Focus on learning and growth.

Student question: {user_message}

Please provide a helpful response:"""

        response = model.generate_content(
            prompt,
            generation_config=genai.types.GenerationConfig(
                max_output_tokens=300,
                temperature=0.7,
            )
        )

        bot_reply = response.text.strip()
        return jsonify({"reply": bot_reply})

    except Exception as e:
        print(f"Error in chat endpoint: {str(e)}")
        error_msg = "Sorry, I'm having trouble right now. Please try again later."
        
        # Check for specific Gemini errors
        if "quota" in str(e).lower() or "billing" in str(e).lower():
            error_msg = "API quota exceeded. Please check your Google AI Studio settings."
        elif "api key" in str(e).lower() or "invalid" in str(e).lower():
            error_msg = "Invalid API key. Please check your Gemini API key."
        elif "rate limit" in str(e).lower():
            error_msg = "Rate limit exceeded. Please wait a moment and try again."
        elif "safety" in str(e).lower():
            error_msg = "Content blocked by safety filters. Please try rephrasing your question."
            
        return jsonify({"error": error_msg}), 500

@app.route("/health", methods=["GET"])
def health_check():
    return jsonify({"status": "healthy", "message": "Idea Pulse AI Agent is running!"})

if __name__ == "__main__":
    app.run(debug=True)

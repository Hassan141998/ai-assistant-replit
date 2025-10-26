from flask import Flask, request, render_template, jsonify
import google.generativeai as genai
import os

app = Flask(__name__)

# Load Gemini API key securely (use Replit Secrets or environment variable)
GEMINI_API_KEY = os.getenv("AIzaSyAZh2uBLaiTxZ-871fTiKXmdByVpWum2BA") or "YOUR_GEMINI_API_KEY"
genai.configure(api_key=GEMINI_API_KEY)

# Initialize Gemini model
model = genai.GenerativeModel("gemini-pro")

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/chat", methods=["POST"])
def chat():
    try:
        user_message = request.json.get("message", "")
        if not user_message:
            return jsonify({"reply": "Please enter a message."})

        response = model.generate_content(user_message)
        reply = response.text
        return jsonify({"reply": reply})
    except Exception as e:
        return jsonify({"reply": f"Error: {str(e)}"})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8080)

from flask import Flask, request, jsonify
from flask_cors import CORS
import requests
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

app = Flask(__name__)
CORS(app)

# Read secrets from .env
GROQ_API_KEY = os.getenv("GROQ_API_KEY")
MODEL = os.getenv("MODEL")  

@app.post("/chat")
def chat():
    data = request.get_json()
    user_msg = data.get("message", "")

    response = requests.post(
        "https://api.groq.com/openai/v1/chat/completions",
        headers={
            "Authorization": f"Bearer {GROQ_API_KEY}",
            "Content-Type": "application/json"
        },
        json={
            "model": MODEL,
            "messages": [
                {"role": "user", "content": user_msg}
            ]
        }
    )

    print(response.json())   # log response
    return response.json()   # return JSON to frontend

if __name__ == "__main__":
    app.run(debug=True, port=5000)

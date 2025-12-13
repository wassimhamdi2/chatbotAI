## 📸 Chat Demo

![Chat Demo](imageDemo/chat.PNG)

# 🤖 Chatbot AI Application


A simple **full-stack chatbot application** built with **Angular (frontend)** and **Flask (backend)**, using the **Groq API** for AI-powered chat responses.

This project demonstrates:

* Modern Angular UI for chat interfaces
* Flask REST API
* Secure API key management using `.env`
* CORS handling for frontend ↔ backend communication

---

## 🧱 Project Structure

```
chatbot/
│
├── chatbotFrontend/      # Angular application
│
├── chatbotBackend/       # Flask backend
│   ├── app.py            # Main Flask app
│   ├── .env              # Environment variables (ignored by Git)
│   ├── .gitignore        # Git ignore rules
│   └── requirements.txt # Python dependencies
│
└── README.md
```

---

## 🚀 Features

* 💬 Real-time chat interface
* 🤖 AI responses powered by **Groq (LLaMA 3.1)**
* 🔐 API key secured via environment variables
* 🌐 CORS enabled for frontend usage
* 🎨 Modern chat UI (user & bot avatars, message bubbles)

---

## 🛠️ Tech Stack

### Frontend

* Angular
* HTML / CSS / TypeScript

### Backend

* Python 3
* Flask
* Flask-CORS
* Requests
* python-dotenv

### AI Service

* Groq API
* Model: `llama-3.1-8b-instant`

---



## 🔐 Security Notes

* API keys are stored in `.env`
* `.env` is ignored via `.gitignore`
* Never hardcode secrets in source files

---

## 📸 UI Behavior

* User messages appear on the **right** with user avatar
* Bot messages appear on the **left** with robot avatar
* Message bubble appears before the avatar

---


## 👤 Author

**Wassim Hamdi**
Software Engineering Student
Interested in Web, AI, Mobile & IoT Development

---

## 📄 License

This project is for educational purposes.

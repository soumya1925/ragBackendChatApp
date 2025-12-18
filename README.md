# 🚀 RAG-Based AI Chat Backend

> A production-ready **Retrieval-Augmented Generation (RAG)** backend built with  
> **Node.js · Express · Qdrant · Redis · PostgreSQL · Gemini API · Docker**

---

## 📌 Overview

This project is an **AI-powered chat backend** that:
- Ingests documents into a **Vector Database (Qdrant)**
- Performs **semantic search**
- Generates answers using **Google Gemini**
- Maintains short-term conversation memory with **Redis**
- Stores structured chat logs in **PostgreSQL** for analytics

Designed for **scalability**, **observability**, and **production deployment**.

---

## ✨ Features

- 🔎 Semantic Search using Vector DB (Qdrant)
- 🤖 LLM-powered responses via Gemini
- 🧠 Context-aware conversations (Redis)
- 📊 Persistent chat history (PostgreSQL)
- 🐳 Fully Dockerized
- ☁️ Cloud-ready (AWS EC2 / Render)

---

## 🧰 Tech Stack

| Layer | Technology |
|-----|-----------|
| Backend | Node.js, Express |
| Vector DB | Qdrant |
| Cache | Redis |
| Database | PostgreSQL |
| LLM | Google Gemini |
| Deployment | Docker, AWS EC2, Render |

---

## 📂 Project Structure
```
rag-backend/
├── src/
│ ├── app.js
│ ├── server.js
│ ├── routes/
│ │ ├── ingest.routes.js
│ │ ├── chat.routes.js
│ │ └── history.routes.js
│ ├── controllers/
│ │ ├── ingest.controller.js
│ │ ├── chat.controller.js
│ │ └── history.controller.js
│ ├── services/
│ │ ├── embedding.service.js
│ │ ├── qdrant.service.js
│ │ ├── gemini.service.js
│ │ ├── redis.service.js
│ │ └── ingest.service.js
│ ├── db/
│ │ ├── postgres.js
│ │ └── models.sql
│ ├── middlewares/
│ │ ├── error.middleware.js
│ │ └── validate.middleware.js
│ └── utils/logger.js
├── mock-data/news.json
├── docker-compose.yml
├── Dockerfile
├── postman_collection.json
└── README.md
```

---

## 🚀 API Endpoints

### 🔹 Health Check
```http
GET /
🔹 Ingest Documents
http
Copy code
POST /ingest
Response

json
Copy code
{
  "message": "Documents ingested successfully",
  "documents": 2
}
🔹 Chat (RAG)
http
Copy code
POST /chat
Request

json
Copy code
{
  "sessionId": "demo",
  "query": "Tell me about AI news"
}
Response

json
Copy code
{
  "answer": "Artificial intelligence is evolving rapidly..."
}
🔹 Chat History
http
Copy code
GET /history/:sessionId
🐳 Installation & Setup
✅ Prerequisites
Docker & Docker Compose
```

Node.js (optional for local dev)

Google Gemini API Key

🔧 Environment Variables
Create a .env file:

env
Copy code
PORT=3000

GEMINI_API_KEY=your_api_key_here
GEMINI_URL=https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key

POSTGRES_HOST=postgres
POSTGRES_DB=postgres
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres

REDIS_HOST=redis
REDIS_PORT=6379

QDRANT_URL=http://qdrant:6333
▶️ Run with Docker
bash
Copy code
docker-compose up --build
API will be live at:

arduino
Copy code
http://localhost:3000
🧪 Testing with Postman
Example Chat Queries
json
Copy code
{ "sessionId": "demo", "query": "What is artificial intelligence?" }
json
Copy code
{ "sessionId": "demo", "query": "Summarize the news" }
json
Copy code
{ "sessionId": "demo", "query": "Tell me more about that" }
☁️ Deployment
🔹 AWS EC2
Ubuntu 22.04

Docker + Docker Compose

Nginx reverse proxy

HTTPS via Let’s Encrypt

🔹 Render
Docker-based deployment

Managed environment

Auto HTTPS

🌍 Deployment URL (Demo)
arduino
Copy code
https://your-deployed-api-url.com
(Replace with your actual URL)

🔐 Security Best Practices
Use .env for secrets

Restrict SSH access (AWS Security Groups)

Enable HTTPS (Nginx + Certbot)

Do not expose Redis/Postgres publicly

📈 Future Improvements
🔐 Authentication (JWT)

📊 Analytics Dashboard

📁 Multi-document ingestion

🧪 Automated testing

🧠 Long-term memory summarization

👤 Author
Soumya
AI & Backend Developer

⭐ If you like this project
Give it a ⭐ and feel free to contribute!

yaml
Copy code

---

If you want, I can also:
- 🔥 Add **badges** (Docker, AWS, Node)
- 📘 Generate **Swagger/OpenAPI docs**
- 🧩 Create a **frontend README**
- 🧪 Add **test cases section**

Just tell me 👍




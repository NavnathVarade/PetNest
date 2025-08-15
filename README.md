# 🐾 PetNest - A pet adoptation platform with Gen-AI

PetNest AI is a full-stack, AI-powered pet adoption platform. Users can upload pets, explore profiles, and chat with an AI assistant. The system integrates image detection, AI embeddings, real-time chat, and secure authentication.

## Table of Contents

* Project Overview
* Key Features
* System Architecture
* Backend Overview

  * Chatbot Backend
  * Server Backend
* Frontend Overview
* Data & Functional Flow
* Routing & Navigation
* Tech Stack
* Installation & Setup
* API Endpoints
* Screenshots
* Production Notes
* Contributing
* License

---

## Project Overview

PetNest AI allows users to:

* Upload pet images and receive AI-based detection of type, breed, and color.
* Fill out additional pet details (age, weight, personality, city).
* Browse and discover pets via dynamic filtering.
* Chat with an AI assistant powered by HuggingFace embeddings and Google Gemini.
* Manage their profile, pets, and chat history securely.

---

## Key Features

* Multi-step pet upload flow with AI detection
* Real-time chat with AI assistant
* Pet discovery with dynamic filters
* User authentication (JWT, refresh tokens, Google OAuth)
* Secure file uploads via Cloudinary
* Fully responsive design with TailwindCSS
* Redux state management for user and chat data
* Form validation using react-hook-form + Zod

---

## System Architecture

PetNest AI is divided into Frontend, Server Backend, and Chatbot Backend, with a MongoDB database.

Frontend ↔ Backend ↔ Database/AI architecture ensures smooth integration:

```
Frontend (React + Redux)
           |
           v
Server Backend (Express + Socket.IO)
           |
           v
Database (MongoDB via Prisma)
           |
           v
Chatbot Backend (Flask + Pinecone + HuggingFace + Gemini)
```

---

## Backend Overview

### Chatbot Backend

Handles AI chat queries and knowledge base.

**Flow:**

1. Loads PDFs.
2. Splits documents into chunks with RecursiveCharacterTextSplitter.
3. Generates embeddings using HuggingFace intfloat/multilingual-e5-large.
4. Stores embeddings in Pinecone vector DB.
5. Handles queries via Flask API, retrieves context from Pinecone, and responds using Google Gemini.

**Endpoints:**

| Endpoint | Method | Description                         |
| -------- | ------ | ----------------------------------- |
| /        | POST   | Ask AI chatbot a question           |
| /cron    | GET    | Placeholder endpoint (returns "hi") |

**Strengths:** clear separation of ingestion & query, batching for embeddings, secure env variables

---

### Server Backend

Main backend API for PetNest:

**Responsibilities:**

* User Authentication: JWT, Google OAuth, session management
* Pet Management: Upload, explore pets, AI image detection (Gemini)
* Chat System: Real-time messaging using Socket.IO
* Middleware & Utilities: File uploads (multer), Cloudinary, error handling, async handler
* Database: MongoDB with Prisma ORM

**Database Models (via Prisma):**

* **User:** id, name, email, photo, relation to pets
* **Pet:** type, breed, weight, city, gender, image
* **Chat, ChatUser, Message:** real-time chat system
* **Enums:** Animal types, weight, breed

**Server Flow:**

1. Express server initialization (CORS, cookie parsing, JSON handling)
2. Routes mounted under /api with authentication middleware
3. Socket.IO handles online users, private messaging, and disconnections
4. Controllers manage users, pets, and chat operations

**Production Notes:**

* ✅ Strengths: organized structure, JWT auth, real-time chat, Prisma ORM, Cloudinary

**Key Controllers:**

* **User Controller:** JWT auth, refresh tokens, Google OAuth, secure cookies
* **UserChat Controller:** Chat creation, message addition, type-safe Prisma queries
* **Gemini Controller:** AI-based pet image detection, strict JSON response, file cleanup

---

## Frontend Overview

* React 18 + TypeScript for SPA
* TailwindCSS for responsive UI
* Redux Toolkit: userSlice, chatSlice, userChatSlice
* React Router v6: Dynamic routes (/pet/\:id, /chatwithai)
* Pages: Upload, Discover, PetProfile, Profile, ChatWithAI
* Forms: react-hook-form + Zod validation
* AI Chat: Redux + Socket.IO middleware for real-time messaging

---

## Data & Functional Flow

**Pet Upload Flow:**
Upload image → preview → AI detection → fills type, breed, color → user fills remaining details → submit → backend stores pet → redirect to Discover page

**Pet Discovery Flow:**
Filter pets by type, breed, gender, city, weight, color, age → fetch from /api/explore → display pet cards → link to individual pet profile

**AI Chat Flow:**
User submits query → Redux updates state → Socket.IO sends message → backend chatbot generates response → response stored in DB → Redux updates chat log → auto-scroll to latest message

---

## Routing & Navigation

| Route       | Component      | Purpose                         |
| ----------- | -------------- | ------------------------------- |
| /login      | Auth pages     | Login / Signup                  |
| /profile    | Profile.tsx    | User account management         |
| /upload     | Upload.tsx     | Pet image upload + AI detection |
| /discover   | Discover.tsx   | Browse pets                     |
| /pet/\:id   | PetData.tsx    | Detailed pet profile            |
| /chatwithai | ChatWithAi.tsx | AI chat interface               |
| /chat       | ChatPage.tsx   | User chat history               |

---

## Tech Stack

* **Frontend:** React 18, TypeScript, Redux Toolkit, TailwindCSS, react-hook-form, Zod, Axios, React Router v6
* **Backend:** Node.js, Express, Socket.IO, Prisma ORM, MongoDB, Multer, Cloudinary
* **Chatbot:** Flask, HuggingFace embeddings, Pinecone, Google Gemini

---

## Installation & Setup

**Clone repository:**

```bash
git clone https://github.com/NavnathVarade/PetNest.git
cd PetNest
```

**Install dependencies:**

```bash
cd frontend && npm install
cd ../backend && npm install
cd ../chatbot && pip install -r requirements.txt
```

**Setup environment variables:**

* **Frontend (.env)**

```
VITE_BACKEND_PATH=http://localhost:5000
VITE_CHAT_PATH=http://localhost:5000/api/chat
```

* **Backend (.env)**

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/petnest
JWT_SECRET=your_secret_key
CLOUDINARY_URL=your_cloudinary_url
```

* **Chatbot (.env)**

```
PINECONE_API_KEY=your_key
PINECONE_ENV=your_env
HUGGINGFACE_MODEL=intfloat/multilingual-e5-large
GOOGLE_API_KEY=your_google_key
```

**Run servers:**

```bash
# Backend
cd backend
npm run dev

# Frontend
cd frontend
npm run dev

# Chatbot
cd chatbot
python app.py
python prompt.py
```

---

## API Endpoints

| Endpoint                  | Method | Description                       |
| ------------------------- | ------ | --------------------------------- |
| /api/upload-a-pet         | POST   | Upload pet with image and details |
| /api/detect               | POST   | AI detect pet type, breed, color  |
| /api/pet/\:id             | GET    | Fetch pet data by ID              |
| /api/userchat/getchats    | POST   | Fetch user chat history           |
| /api/chat                 | POST   | Send message to AI chatbot        |
| /api/user/login           | POST   | Login user                        |
| /api/user/register        | POST   | Register user                     |
| /api/user/googleSignup    | POST   | Google OAuth signup/login         |
| /api/user/logout          | POST   | Logout user                       |
| /api/user/isAuthenticated | GET    | Check authentication              |

---


## Production Notes

**✅ Strengths:**

* Organized folder structure
* JWT authentication and route protection
* Real-time chat via Socket.IO
* AI image detection integration
* Prisma ORM for type-safe DB interactions

---

## Contributing

1. Fork repository
2. Create feature branch: `git checkout -b feature/my-feature`
3. Commit changes: `git commit -m "Add feature"`
4. Push: `git push origin feature/my-feature`
5. Open Pull Request

---

## License

MIT License © 2025 Navnath




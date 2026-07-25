# 🧠 MindSparks — AI-Powered Quiz Generator

> **Tagline:** “Turn any document into an interactive quiz in seconds”  
> **Portfolio MVP Project** • Built with Node.js, Express, Gemini AI, Supabase, React, Vite, Tailwind CSS, & Framer Motion.

---

## 🌟 Overview

**MindSparks** helps students and educators instantly transform study documents (PDF, DOCX, TXT) into gamified, interactive multiple-choice quizzes using Gemini AI.

- ⚡ **Zero Storage Footprint:** Uploaded documents are parsed 100% in memory (RAM buffer) and never saved to disk or Supabase storage.
- 🎯 **1-Click Preset Demo Topics:** Try immediately with pre-loaded topics (*Intro to Astrophysics*, *World War II Overview*, *JavaScript Fundamentals*).
- 🏆 **Gamified Quiz Arena:** 30s countdown timer per question, dynamic feedback animations (green pulse for correct, red shake for wrong), and score confetti celebrations.
- 📚 **Quiz History & Review Board:** Archive and review past quiz scores, questions, and explanations.

---

## 🛠️ Tech Stack

### Backend (`/backend`)
- **Runtime & Framework:** Node.js (v20 LTS), Express 4
- **AI Integration:** `@google/generative-ai` (`gemini-1.5-flash` with structured JSON schema)
- **Document Extractors:** `pdf-parse` (PDF), `mammoth` (DOCX), `fs.readFile` (TXT)
- **In-Memory File Uploads:** `multer` (`multer.memoryStorage()`)
- **Database:** Supabase (`@supabase/supabase-js`) with dual DB & MemoryStore fallback
- **Security:** `helmet`, `cors`, `express-rate-limit`

### Frontend (`/frontend`)
- **UI Framework:** React 18, Vite 5
- **Styling:** Tailwind CSS (Dark-First Aesthetics), Lucide Icons
- **Animations:** Framer Motion, Canvas Confetti
- **Routing:** React Router DOM v6

---

## 🚀 Quick Start (Local Development)

### 1. Clone & Install Dependencies

```bash
# Backend setup
cd backend
npm install
npm run dev # Starts on http://localhost:3000

# Frontend setup (in a second terminal)
cd ../frontend
npm install
npm run dev # Starts on http://localhost:5173
```

### 2. Environment Variables

#### Backend (`/backend/.env`)
```bash
NODE_ENV=development
PORT=3000
FRONTEND_URL=http://localhost:5173

SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

GEMINI_API_KEY=your-gemini-api-key
```

#### Frontend (`/frontend/.env`)
```bash
VITE_API_URL=http://localhost:3000/api
VITE_APP_NAME=MindSparks
```

---

## 📋 API Specification

- `POST /api/upload` — Upload PDF/DOCX/TXT file or send sample text to generate quiz.
- `GET /api/quizzes/:id` — Retrieve quiz details and questions.
- `POST /api/quizzes/:id/attempt` — Submit user quiz answers and calculate score.
- `GET /api/history` — Get history of created quizzes and attempts.
- `GET /api/health` — Server status health check.

---

## 📄 License

[MIT License](LICENSE)

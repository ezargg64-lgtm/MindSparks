# 🧠 MindSparks — AI-Powered Quiz Generator

<div align="center">

> **“Turn any study document into an interactive quiz in seconds”**

[![Live Demo](https://img.shields.io/badge/🌐_Live_Demo-mindsparks--virid.vercel.app-58cc02?style=for-the-badge&logo=vercel&logoColor=white)](https://mindsparks-virid.vercel.app/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](LICENSE)
[![AI Model](https://img.shields.io/badge/AI_Model-Gemini_2.5_Flash-1cb0f6?style=for-the-badge&logo=google-gemini&logoColor=white)](https://ai.google.dev/)

[**🌐 Experience Live Demo**](https://mindsparks-virid.vercel.app/) • [**✨ Features**](#-key-features) • [**🎨 Design System**](#-duolingo-design-system) • [**🏗️ Architecture**](#%EF%B8%8F-system-architecture) • [**🚀 Local Setup**](#-local-development-setup)

---

</div>

## 🌟 Overview

**MindSparks** helps students and educators instantly transform study documents (PDF, DOCX, TXT) into gamified, interactive multiple-choice quizzes using **Google Gemini 2.5 Flash AI** and **Supabase PostgreSQL**.

Designed with a **Duolingo-inspired playful 3D design system**, it offers instant feedback, a 30-second countdown timer, 1-click shareable quiz URLs, and zero-storage in-memory file parsing.

---

## ✨ Key Features

- 🌐 **Live Web Application:** Hosted on Vercel at [mindsparks-virid.vercel.app](https://mindsparks-virid.vercel.app/).
- ⚡ **Zero File Storage Footprint:** Uploaded PDF/DOCX/TXT files are parsed 100% in RAM memory buffers and immediately released. No documents are saved on disk or Supabase storage.
- 🎯 **1-Click Preset Demo Topics:** Try instantly with pre-loaded topics (*Intro to Astrophysics*, *World War II Overview*, *JavaScript Fundamentals*).
- 🔗 **1-Click Shareable Quiz Links:** Every generated quiz generates a unique shareable URL (`/quiz/:id`) with 1-click clipboard copy and toast notifications.
- 🏆 **Gamified Quiz Arena:** 30-second countdown timer per question with color transitions, instant answer feedback (green glow pulse for correct, red shake for wrong), and score confetti celebrations.
- 📚 **Quiz History Board:** Complete history of previously generated quizzes and scores saved live in Supabase PostgreSQL.

---

## 🎨 Duolingo Design System

The interface follows the **Duolingo Style Reference** design guidelines:
- **Canvas & Palette:** Light storybook white paper canvas (`#ffffff`), Charcoal headings (`#4b4b4b`), Pencil Gray body copy (`#777777`), Eager Green (`#58cc02`), and Spark Blue (`#1cb0f6`).
- **Typography:** Chubby rounded display & body font **Nunito** from Google Fonts.
- **3D Sticker Components:** Buttons and cards feature 2px solid borders with 4px 3D bottom borders (`.btn-duo-primary`, `.btn-duo-blue`, `.card-duo`).
- **Footer Band:** Full-bleed `#58cc02` green footer band with `#d7ffb8` text accents.

---

## 🏗️ System Architecture

```
┌─────────────────────────┐        ┌─────────────────────────┐        ┌─────────────────────────┐
│   Vercel Web App (UI)   │        │ Node.js Serverless API  │        │   Supabase PostgreSQL   │
│ React 18 + Vite + Duo UI│───────▶│ Express + Gemini 2.5 AI │───────▶│ Quizzes, Questions,     │
│  (mindsparks-virid)     │        │ Memory Multer Parsing   │        │ Quiz Attempts Tables    │
└─────────────────────────┘        └─────────────────────────┘        └─────────────────────────┘
```

---

## 🛠️ Tech Stack

### Frontend (`/frontend`)
- **Framework & Build:** React 18, Vite 6
- **Styling & UI:** Tailwind CSS (Duolingo 3D Aesthetics), Lucide Icons
- **Animations:** Framer Motion, Canvas Confetti
- **Routing:** React Router DOM v6

### Backend (`/backend`)
- **Runtime:** Node.js 20 LTS, Express 4, Vercel Serverless Functions
- **AI Integration:** `@google/generative-ai` (`gemini-2.5-flash` with structured JSON schema)
- **Document Parsers:** `pdf-parse` (PDF), `mammoth` (DOCX), `fs.readFile` (TXT)
- **File Processing:** `multer` (`multer.memoryStorage()`)
- **Database:** Supabase (`@supabase/supabase-js`) with dual DB & MemoryStore fallback

---

## 📋 API Specification

| Method | Endpoint | Description |
| shadow | -------- | ----------- |
| `POST` | `/api/upload` | Upload PDF/DOCX/TXT file or send sample text to generate quiz |
| `GET` | `/api/quizzes/:id` | Retrieve quiz details and question array by ID |
| `POST` | `/api/quizzes/:id/attempt` | Submit user quiz answers and calculate final score |
| `GET` | `/api/history` | Get list of all created quizzes and attempts |
| `GET` | `/api/health` | API health check endpoint |

---

## 🚀 Local Development Setup

### 1. Clone & Install Dependencies

```bash
git clone https://github.com/ezargg64-lgtm/MindSparks.git
cd MindSparks

# Backend setup
cd backend
npm install
npm run dev  # Starts on http://localhost:3000

# Frontend setup (in a new terminal)
cd ../frontend
npm install
npm run dev  # Starts on http://localhost:5173
```

### 2. Environment Variables

#### Backend (`/backend/.env`)
```bash
NODE_ENV=development
PORT=3000
FRONTEND_URL=http://localhost:5173

SUPABASE_URL=https://uultwztjznedkflpymdo.supabase.co
SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key

GEMINI_API_KEY=your-gemini-api-key
```

#### Frontend (`/frontend/.env`)
```bash
VITE_API_URL=http://localhost:3000/api
VITE_APP_NAME=MindSparks
```

---

## 📄 License

Distributed under the **[MIT License](LICENSE)**.

---

<div align="center">
Built with ❤️ for learners & educators worldwide.
</div>

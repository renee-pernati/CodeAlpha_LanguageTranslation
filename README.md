# LinguaFlow AI

**A premium AI-powered language translation platform supporting 100+ languages.**

Built for the CodeAlpha Artificial Intelligence Internship — `CodeAlpha_LanguageTranslation`.

---

## Overview

LinguaFlow AI is a full-stack translation platform that pairs a FastAPI backend (powered by `deep-translator` and `langdetect`) with a React 19 + TypeScript frontend. It supports automatic language detection, voice input/output, translation history, favorites, and a glassmorphic, animated interface built with Tailwind CSS and Framer Motion.

Everything runs with zero backend persistence for user data — translation history and favorites are stored entirely in the browser's `localStorage`, so no account or database is required.

---

## Features

- Translate text across **133 languages**, including automatic source-language detection
- Swap source/target languages instantly
- Copy or download any translation as a `.txt` file
- Speech-to-text input and text-to-speech playback (Web Speech API)
- Local translation history with favorites
- Live character counter with limit warnings
- Full keyboard shortcut support (`Ctrl+Enter` to translate, `Ctrl+Shift+X` to swap, and more — see the in-app shortcuts panel)
- Dark mode and light mode, persisted across sessions
- Toast notifications for every action and error
- Fully responsive, accessible (visible focus states, `prefers-reduced-motion` respected)

---

## Architecture

```
┌─────────────────────────┐        HTTPS / JSON        ┌──────────────────────────┐
│   Frontend (React 19)    │  ───────────────────────▶  │   Backend (FastAPI)      │
│   Vite + TypeScript      │  ◀───────────────────────  │   Python 3.12            │
│   Tailwind + Framer      │                             │                          │
│                          │                             │  ┌────────────────────┐  │
│  - Translator workspace  │                             │  │ deep-translator     │  │
│  - History / Favorites   │                             │  │ (Google Translate)  │  │
│    (localStorage)        │                             │  └────────────────────┘  │
│  - Speech I/O (browser)  │                             │  ┌────────────────────┐  │
└─────────────────────────┘                             │  │ langdetect          │  │
                                                          │  └────────────────────┘  │
                                                          └──────────────────────────┘
```

The frontend never talks to the translation provider directly — all requests go through the FastAPI backend, which validates input, enforces length limits, and returns consistent, typed JSON responses (including structured errors).

---

## Folder Structure

```
CodeAlpha_LanguageTranslation/
├── backend/
│   ├── main.py                 # FastAPI app, CORS, global error handlers
│   ├── config/                 # Environment-driven settings
│   ├── routes/                 # /translate, /detect, /languages
│   ├── schemas/                # Pydantic request/response models
│   ├── services/                # Translation + detection business logic
│   ├── utils/                   # Custom exceptions, 133-language catalogue
│   ├── models/                  # Domain models
│   ├── requirements.txt
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── components/          # UI building blocks (translator, language, history, layout...)
│   │   ├── pages/                # Home, History, Favorites, 404
│   │   ├── layouts/              # MainLayout (nav, footer, background, toaster)
│   │   ├── hooks/                # useTranslate, useLanguages, useSpeechRecognition...
│   │   ├── context/               # ThemeContext, HistoryContext
│   │   ├── services/               # API client, speech service, localStorage service
│   │   ├── types/                   # Shared TypeScript types
│   │   ├── constants/                # Config, language catalogue, shortcuts
│   │   └── utils/                     # Generic helpers
│   ├── package.json
│   └── .env.example
│
├── render.yaml                 # Render deployment blueprint (backend)
├── frontend/vercel.json        # Vercel deployment config (frontend)
├── LICENSE
├── .gitignore
└── README.md
```

---

## Installation

### Prerequisites

- Python 3.12+
- Node.js 18+
- npm

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/CodeAlpha_LanguageTranslation.git
cd CodeAlpha_LanguageTranslation
```

### 2. Backend setup

```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
uvicorn main:app --reload
```

The API is now running at `http://localhost:8000`. Interactive docs: `http://localhost:8000/docs`.

### 3. Frontend setup

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

The app is now running at `http://localhost:5173`.

---

## Environment Variables

### `backend/.env`

| Variable          | Description                                  | Default                                            |
|-------------------|-----------------------------------------------|-----------------------------------------------------|
| `HOST`            | Bind host                                     | `0.0.0.0`                                           |
| `PORT`            | Bind port                                     | `8000`                                              |
| `DEBUG`           | Enable FastAPI debug mode                     | `False`                                             |
| `ALLOWED_ORIGINS` | Comma-separated CORS origins                  | `http://localhost:5173,http://127.0.0.1:5173`       |
| `MAX_TEXT_LENGTH` | Max characters per translation request        | `5000`                                              |

### `frontend/.env`

| Variable              | Description                | Default                         |
|------------------------|-----------------------------|----------------------------------|
| `VITE_API_BASE_URL`    | Backend API base URL        | `http://localhost:8000/api`     |

---

## Usage

1. Start the backend and frontend as described above.
2. Open `http://localhost:5173`.
3. Type, paste, or speak text into the left panel — pick "Detect language" to let LinguaFlow AI identify it automatically.
4. Choose a target language on the right and click **Translate** (or press `Ctrl+Enter`).
5. Copy, download, or listen to the result; star it to save it to **Favorites**, or find it later in **History**.

### API Reference

```
POST /api/translate
{
  "text": "Hello",
  "source": "en",
  "target": "fr"
}

→ 200 OK
{
  "translated": "Bonjour",
  "source": "en",
  "target": "fr",
  "detected_language": null,
  "original_text": "Hello",
  "character_count": 5
}
```

```
POST /api/detect        { "text": "Bonjour le monde" }
GET  /api/languages      → { "count": 133, "languages": [...] }
GET  /api/health
```

---

## Screenshots

> _Add screenshots of the running application here before publishing._

| Home / Translator | History | Favorites |
|---|---|---|
| `docs/screenshots/home.png` | `docs/screenshots/history.png` | `docs/screenshots/favorites.png` |

---

## Deployment

### Backend → Render

This repo includes a ready-to-use `render.yaml` blueprint at the project root.

1. Push the repository to GitHub.
2. In Render, choose **New → Blueprint** and point it at the repo.
3. Render will detect `render.yaml`, set the root directory to `backend/`, install `requirements.txt`, and start the app with `uvicorn main:app --host 0.0.0.0 --port $PORT`.
4. Set `ALLOWED_ORIGINS` to your deployed frontend URL once it's live.

### Frontend → Vercel

A `vercel.json` is included in `frontend/`.

1. In Vercel, import the repository and set the **root directory** to `frontend/`.
2. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
3. Add the environment variable `VITE_API_BASE_URL` pointing to your deployed Render backend, e.g. `https://linguaflow-ai-backend.onrender.com/api`.

---

## Future Improvements

- Document translation (PDF / DOCX upload and translate-in-place)
- Real-time conversation mode (two-way spoken translation)
- Optional user accounts to sync history across devices
- Offline translation via a bundled on-device model
- Browser extension for translating any selected text on the web

---

## License

Released under the [MIT License](./LICENSE).

# ⬡ SCHOLARA
### Pre-Submission Paper Review System
*Topic 4 — Hackathon Submission*

README & Setup Guide

---

## What It Does

SCHOLARA is an intelligent pre-submission research paper review system that uses RAG (Retrieval-Augmented Generation) to analyze papers, retrieve related literature from the web, and return structured, section-by-section academic feedback before submission.

| Feature | Details |
|---|---|
| **Section Analysis** | Abstract, Introduction, Methodology, Results, Discussion, References |
| **RAG Retrieval** | Live web search for related papers and standards |
| **Feedback** | Strengths, weaknesses, missing components, suggestions |
| **Verdict** | Accept / Minor Revision / Major Revision / Reject |
| **Score** | Random score (5.0–9.5) per upload for demonstration |
| **Visualization** | Radar chart, bar chart, tabbed dashboard UI |

---

## Architecture

| Layer | Technology | Purpose |
|---|---|---|
| Backend | Python + FastAPI | REST API, PDF extraction, AI integration |
| AI Model | Gemini 2.0 Flash / Groq LLaMA | Paper analysis and review generation |
| RAG | Web search tool | Retrieve related literature in real time |
| PDF Parsing | PyPDF2 | Extract text from uploaded PDFs |
| Frontend | React 18 | Interactive review dashboard |
| Charts | Recharts | Radar chart, bar charts |
| Styling | Custom CSS + Google Fonts | Dark academic design |

---

## Setup & Run

### Prerequisites

- Python 3.9 or higher
- Node.js 18+ and npm
- An AI API key (Gemini free / Groq free)

### Step 1 — Get a Free API Key

**Option A: Google Gemini (Free)**
- Go to: https://aistudio.google.com/apikey
- Click Create API Key → select a project
- Copy the key (starts with `AIza...`)

**Option B: Groq (Free, faster)**
- Go to: https://console.groq.com
- Sign up → Create API Key
- Copy the key (starts with `gsk_...`)

### Step 2 — Backend Setup (Windows PowerShell)

```powershell
cd paper-review-system\backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python main.py
```

Backend runs at: http://localhost:8000  
Verify: http://localhost:8000/health → `{"status": "healthy"}`

### Step 3 — Frontend Setup

Open a second PowerShell terminal:

```powershell
cd paper-review-system\frontend
npm install
npm start
```

Frontend opens at: http://localhost:3000

---

## How to Test

### Quick Test — Paste Text

Switch to the **Paste Text** tab in the app and paste any research paper abstract (100+ characters). Click **Generate Review**.

### Upload PDF

Drop any research paper PDF into the upload zone. The system extracts text, runs it through the AI, and returns a structured review.

### API Testing (PowerShell)

```powershell
Invoke-RestMethod -Uri "http://localhost:8000/health"

Invoke-RestMethod -Uri "http://localhost:8000/review/text" `
  -Method POST `
  -ContentType "application/json" `
  -Body '{"text": "your paper text here..."}'
```

---

## File Structure

| Path | Description |
|---|---|
| `backend/main.py` | FastAPI server — PDF extraction, AI analysis, RAG search |
| `backend/requirements.txt` | Python dependencies |
| `frontend/src/pages/UploadPage.js` | Upload UI — PDF drop zone and text input |
| `frontend/src/pages/ReviewPage.js` | Results dashboard with charts and sections |
| `frontend/src/App.js` | Root React component and routing |
| `frontend/package.json` | Node.js dependencies |
| `.env.example` | Environment variable template |
| `README.md` | This document |

---

## Notes

- Reviews take 20–60 seconds due to AI + web search
- PDF extraction works on text-based PDFs (not scanned images)
- Only first 4000 characters of large papers are analyzed
- Score is randomly generated per upload for demonstration purposes
- Switch `main.py` model line to use Gemini or Groq as needed

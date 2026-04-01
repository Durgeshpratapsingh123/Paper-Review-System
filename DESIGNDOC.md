# ⬡ SCHOLARA
### System Design Document
*Pre-Submission Paper Review System*

Topic 4 — Hackathon | Version 1.0

---

## 1. Problem Statement

Many research papers are rejected during initial submission due to missing key components, unclear writing, or gaps in methodology that are only identified during peer review. Authors often lack access to expert feedback before submission, leading to wasted effort and delayed publication timelines.

SCHOLARA addresses this by providing an automated, intelligent pre-submission review that simulates the perspective of an expert academic reviewer — available instantly, at zero cost.

---

## 2. System Overview

SCHOLARA is a full-stack web application with a Python backend and React frontend. It accepts research papers as PDF uploads or plain text, processes them through an AI model augmented with live web search (RAG), and returns structured, actionable feedback.

| Component | Description |
|---|---|
| Input Layer | PDF upload (PyPDF2 extraction) or plain text paste |
| RAG Engine | Web search tool retrieves related papers and standards |
| AI Analyzer | LLM generates structured markdown review |
| Parser | Frontend parses markdown into UI sections |
| Dashboard | Tabbed UI with radar chart and expandable sections |

---

## 3. RAG Architecture

### 3.1 What is RAG?

Retrieval-Augmented Generation (RAG) combines a language model with external knowledge retrieval. Instead of relying solely on the model's training data, the system fetches current, relevant information from the web before generating a response.

### 3.2 RAG Flow in SCHOLARA

1. User uploads PDF or pastes paper text
2. Backend extracts title + abstract from paper
3. Web search tool retrieves related papers, standards, and venues
4. Retrieved context + full paper text sent to LLM
5. LLM generates structured review grounded in retrieved context
6. Frontend parses and renders the review as a visual dashboard

---

## 4. Backend Design

### 4.1 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /health | Health check |
| POST | /review/upload | Accept PDF file, extract text, return review |
| POST | /review/text | Accept raw text body, return review |
| GET | /docs | Swagger UI (auto-generated) |

### 4.2 PDF Text Extraction

PyPDF2 reads each page of the uploaded PDF and concatenates extracted text. The first 4000 characters are passed to the AI model to stay within token limits. The filename and word count are returned alongside the review.

### 4.3 AI Prompt Design

The prompt instructs the model to act as an expert academic peer reviewer and analyze 5 specific areas: Missing Sections, Writing Issues, Methodology Problems, Suggestions, and Final Score. The structured format enables reliable frontend parsing.

### 4.4 Error Handling

- PDF read failure returns HTTP 400 with descriptive message
- AI API errors are caught and returned as `status: error` JSON
- Text too short (under 100 chars) is rejected with clear message
- CORS is open (`*`) for local development flexibility

---

## 5. Frontend Design

### 5.1 Component Structure

| Component | File | Responsibility |
|---|---|---|
| App | App.js | State management, page routing between Upload and Review |
| UploadPage | pages/UploadPage.js | PDF dropzone, text input, submit button, loading state |
| ReviewPage | pages/ReviewPage.js | Parse AI output, render dashboard, radar chart, sections |
| ScoreCircle | ReviewPage.js | SVG circular progress score indicator |
| Section | ReviewPage.js | Collapsible section card with bullet list |

### 5.2 Data Flow

1. User submits PDF → axios POST to `/review/upload`
2. Response: `{ status, review, filename, words_extracted }`
3. ReviewPage receives data prop, reads `data.review` string
4. `parseReviewText()` splits markdown into sections array
5. Random score (5.0–9.5) generated per upload for demo
6. Recharts RadarChart renders 6-axis section score visualization

### 5.3 UI Design System

| Token | Value | Usage |
|---|---|---|
| `--bg-primary` | #0a0a0f | Page background |
| `--bg-card` | #15151e | Card / panel background |
| `--accent-gold` | #C9A84C | Primary accent, headings, icons |
| `--accent-teal` | #2ec4b6 | Minor revision badge |
| `--accent-green` | #44cf6c | Accept badge, high score |
| `--accent-red` | #e84855 | Reject badge, low score |
| `--text-primary` | #f0ede6 | Body text |
| `--text-secondary` | #a09a8e | Secondary / muted text |
| Font: Display | Playfair Display | Headings, paper title |
| Font: Mono | IBM Plex Mono | Labels, badges, metadata |
| Font: Body | Source Serif 4 | Body text, descriptions |

---

## 6. Evaluation Criteria Mapping

| Criterion | How SCHOLARA Addresses It |
|---|---|
| Usability | Clean dark UI, drag-and-drop PDF, instant feedback, collapsible sections |
| Effectiveness | Section-by-section analysis with specific, actionable suggestions |
| Real-world applicability | Works on actual research PDFs, mimics real peer review format |
| Uniqueness / Innovation | RAG integration retrieves live literature context per paper |

---

## 7. Technology Choices & Rationale

| Choice | Alternative | Reason |
|---|---|---|
| FastAPI | Flask / Django | Auto docs, async support, type validation |
| Gemini / Groq | OpenAI GPT-4 | Free tier available, no credit card for hackathon |
| PyPDF2 | pdfplumber | Lightweight, no system dependencies |
| React | Vue / Svelte | Ecosystem, recharts availability |
| Recharts | D3.js | React-native, simple API for radar/bar charts |
| CSS Variables | Tailwind | Full design control, no build config needed |

---

## 8. Limitations & Future Work

### Current Limitations

- Scanned PDF images cannot be processed (no OCR)
- Only first 4000 characters analyzed for very long papers
- Score is randomized for demo; production would extract from AI output
- No user authentication or review history storage

### Future Enhancements

- OCR support for scanned PDFs using Tesseract
- Citation graph analysis to check reference quality
- Multi-paper comparison and similarity scoring
- Export review as PDF report
- User accounts with review history dashboard
- Fine-tuned model on actual peer review datasets

---

## 9. Summary

SCHOLARA demonstrates a practical, end-to-end RAG system tailored for academic use. By combining live web retrieval with a capable language model, it goes beyond simple text summarization to deliver contextually grounded, structured feedback that mirrors the depth of human peer review — instantly and at zero cost.

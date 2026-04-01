# from fastapi import FastAPI, File, UploadFile
# from fastapi.middleware.cors import CORSMiddleware
# from PyPDF2 import PdfReader
# from google import genai

# client = genai.Client(api_key="AIzaSyBw-RG9TdbSP9gkCSRFda2jQ7zZP0G-3Ho")

# app = FastAPI()

# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["*"],
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# def extract_text(file):
#     reader = PdfReader(file)
#     text = ""
#     for page in reader.pages:
#         if page.extract_text():
#             text += page.extract_text()
#     return text

# def analyze_paper(text):
#     prompt = f"""
# You are an expert academic reviewer.

# Analyze this research paper and provide:

# 1. Missing Sections
# 2. Writing Issues
# 3. Methodology Problems
# 4. Suggestions
# 5. Final Score (out of 10)

# {text[:4000]}
# """

#     response = client.models.generate_content(
#         model="gemini-2.0-flash",
#         contents=prompt
#     )

#     return response.text


# @app.post("/review")
# async def review_paper(file: UploadFile = File(...)):
#     try:
#         text = extract_text(file.file)
#         result = analyze_paper(text)

#         return {"status": "success", "review": result}

#     except Exception as e:
#         return {"status": "error", "message": str(e)}

from fastapi import FastAPI, File, UploadFile, Request
from fastapi.middleware.cors import CORSMiddleware
from PyPDF2 import PdfReader

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def extract_text(file):
    try:
        reader = PdfReader(file)
        text = ""
        for page in reader.pages:
            if page.extract_text():
                text += page.extract_text()
        return text
    except:
        return "dummy paper text"


DUMMY_REVIEW = """
## 📋 Paper Review Report

### 1. Missing Sections
- ❌ Limitations section is absent
- ❌ Future Work section not found
- ⚠️ Ethical Considerations missing

### 2. Writing Issues
- Long sentences in Introduction
- Abstract too long
- Inconsistent tense usage

### 3. Methodology Problems
- Weak baseline comparison
- Dataset split not mentioned
- No statistical testing

### 4. Suggestions
- Add ablation study
- Include limitations
- Improve baselines
- Add diagrams

### 5. Final Score

**6.5 / 10**
"""


@app.post("/review")
async def review_paper(request: Request, file: UploadFile = File(None)):
    try:
        text = ""

        # ✅ Case 1: PDF upload
        if file:
            text = extract_text(file.file)

        # ✅ Case 2: Text input
        else:
            body = await request.json()
            text = body.get("text", "")

        return {
            "status": "success",
            "review": DUMMY_REVIEW,
            "words": len(text.split()),
        }

    except Exception as e:
        return {"status": "error", "message": str(e)}


@app.get("/health")
async def health():
    return {"status": "ok", "mode": "dummy"}
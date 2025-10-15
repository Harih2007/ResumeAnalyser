from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import google.generativeai as genai
from PyPDF2 import PdfReader
from docx import Document
import os
from dotenv import load_dotenv
import io
import json

load_dotenv()

app = FastAPI(
    title="Resume Analyzer API",
    description="AI-powered resume analysis using Google Gemini",
    version="1.0.0"
)

# Enable CORS for React frontend
# Get allowed origins from environment variable or use defaults
ALLOWED_ORIGINS = os.getenv("ALLOWED_ORIGINS", "http://localhost:3000,http://localhost:5173").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure Gemini API
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
if not GEMINI_API_KEY:
    raise ValueError("GEMINI_API_KEY environment variable is not set")

genai.configure(api_key=GEMINI_API_KEY)

def extract_text_from_pdf(file_content):
    """Extract text from PDF file using PyPDF2"""
    try:
        pdf_reader = PdfReader(io.BytesIO(file_content))
        text = ""
        for page in pdf_reader.pages:
            text += page.extract_text() + "\n"
        return text.strip()
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Error reading PDF: {str(e)}")

def extract_text_from_docx(file_content):
    """Extract text from DOCX file using python-docx"""
    try:
        doc = Document(io.BytesIO(file_content))
        text = "\n".join([paragraph.text for paragraph in doc.paragraphs])
        return text.strip()
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Error reading DOCX: {str(e)}")

@app.post("/analyze")
async def analyze_resume(file: UploadFile = File(...)):
    """
    Analyze resume file and return AI-powered insights
    
    - Accepts PDF or DOCX files
    - Extracts text from the file
    - Sends to Gemini API for analysis
    - Returns structured JSON with skills, suggestions, and match score
    """
    # Validate file type
    if not file.filename.endswith(('.pdf', '.docx')):
        raise HTTPException(
            status_code=400, 
            detail="Only PDF and DOCX files are supported"
        )
    
    # Read file content
    content = await file.read()
    
    # Extract text based on file type
    if file.filename.endswith('.pdf'):
        text = extract_text_from_pdf(content)
    else:
        text = extract_text_from_docx(content)
    
    # Validate extracted text
    if not text or len(text.strip()) < 50:
        raise HTTPException(
            status_code=400, 
            detail="Could not extract sufficient text from file. Please ensure the file contains readable text."
        )
    
    # Prepare prompt for Gemini - focused on Data Science role
    prompt = f"""Analyze the following resume text. List key skills, missing skills for a Data Science role, and 3 improvement tips:

{text}

Provide your response in this EXACT JSON structure (no additional text):
{{
    "key_skills": ["skill1", "skill2", "skill3", ...],
    "missing_skills": ["skill1", "skill2", "skill3", ...],
    "improvements": ["tip1", "tip2", "tip3"],
    "overall_score": 85,
    "summary": "A brief summary of the candidate's profile"
}}

Instructions:
1. key_skills: List the key technical and soft skills found in the resume
2. missing_skills: List important skills for a Data Science role that are missing from this resume
3. improvements: Provide exactly 3 specific improvement tips
4. overall_score: Rate the resume from 0-100 for a Data Science position
5. summary: Write a concise summary of the candidate's strengths

Return ONLY the JSON object, no markdown formatting or additional text."""
    
    try:
        # Use Gemini 1.5 Flash model
        model = genai.GenerativeModel('gemini-1.5-flash')
        response = model.generate_content(prompt)
        
        # Parse response
        result_text = response.text.strip()
        
        # Remove markdown code blocks if present
        if result_text.startswith('```json'):
            result_text = result_text[7:]
        elif result_text.startswith('```'):
            result_text = result_text[3:]
        
        if result_text.endswith('```'):
            result_text = result_text[:-3]
        
        # Parse JSON
        result = json.loads(result_text.strip())
        
        # Validate response structure
        required_fields = ["key_skills", "missing_skills", "improvements", "overall_score", "summary"]
        for field in required_fields:
            if field not in result:
                raise ValueError(f"Missing required field: {field}")
        
        return result
        
    except json.JSONDecodeError as e:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to parse AI response. Please try again. Error: {str(e)}"
        )
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Error analyzing resume: {str(e)}"
        )

@app.get("/")
async def root():
    """Root endpoint with API information"""
    return {
        "message": "Resume Analyzer API",
        "version": "1.0.0",
        "endpoints": {
            "/analyze": "POST - Analyze resume file",
            "/health": "GET - Health check"
        }
    }

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "gemini_configured": bool(GEMINI_API_KEY)
    }

from fastapi import FastAPI, UploadFile, File, HTTPException, Form
from fastapi.middleware.cors import CORSMiddleware
import google.generativeai as genai
from PyPDF2 import PdfReader
from docx import Document
import os
from dotenv import load_dotenv
import io
import json
try:
    from pdf2image import convert_from_bytes
    import pytesseract
    from PIL import Image
    OCR_AVAILABLE = True
    
    # Set Tesseract path for Windows
    if os.name == 'nt':  # Windows
        tesseract_paths = [
            r'C:\Program Files\Tesseract-OCR\tesseract.exe',
            r'C:\Program Files (x86)\Tesseract-OCR\tesseract.exe',
            os.getenv('TESSERACT_PATH', '')
        ]
        for path in tesseract_paths:
            if path and os.path.exists(path):
                pytesseract.pytesseract.tesseract_cmd = path
                break
except ImportError:
    OCR_AVAILABLE = False

load_dotenv()

app = FastAPI(
    title="Resume Analyzer API",
    description="AI-powered resume analysis using Google Gemini",
    version="1.0.0"
)

# Enable CORS for React frontend - Allow all origins for development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins
    allow_credentials=False,  # Must be False when allow_origins is ["*"]
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure Gemini API
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
if not GEMINI_API_KEY:
    raise ValueError("GEMINI_API_KEY environment variable is not set")

genai.configure(api_key=GEMINI_API_KEY)

def extract_text_from_pdf_with_ocr(file_content):
    """Extract text from image-based PDF using OCR"""
    if not OCR_AVAILABLE:
        raise HTTPException(
            status_code=400,
            detail="OCR libraries not installed. Please install pdf2image and pytesseract."
        )
    
    try:
        # Get poppler path if set
        poppler_path = os.getenv('POPPLER_PATH')
        
        # Convert PDF to images
        if poppler_path and os.path.exists(poppler_path):
            images = convert_from_bytes(file_content, poppler_path=poppler_path)
        else:
            images = convert_from_bytes(file_content)
        
        text = ""
        
        # Extract text from each page using OCR
        for i, image in enumerate(images):
            page_text = pytesseract.image_to_string(image)
            text += page_text + "\n"
        
        return text.strip()
    except Exception as e:
        error_msg = str(e)
        if "poppler" in error_msg.lower():
            raise HTTPException(
                status_code=400,
                detail="Poppler not found. Please install Poppler and set POPPLER_PATH in .env file. See OCR_SETUP.md for instructions."
            )
        raise HTTPException(
            status_code=400,
            detail=f"Error performing OCR: {error_msg}. Make sure Tesseract and Poppler are installed. See OCR_SETUP.md for setup instructions."
        )

def extract_text_from_pdf(file_content):
    """Extract text from PDF file using PyPDF2, fallback to Gemini Vision for image-based PDFs"""
    try:
        pdf_reader = PdfReader(io.BytesIO(file_content))
        text = ""
        for page_num, page in enumerate(pdf_reader.pages):
            page_text = page.extract_text()
            if page_text:
                text += page_text + "\n"
        
        # If no text extracted, try Gemini 2.5 with File API for image-based PDFs
        if not text.strip():
            print("PDF is image-based, using Gemini 2.5 File API...")
            try:
                return extract_text_from_pdf_with_gemini(file_content)
            except Exception as e:
                print(f"Gemini File API failed: {str(e)}")
                raise HTTPException(
                    status_code=400,
                    detail="Your PDF is image-based or scanned. Please convert it to JPG/PNG and upload the image instead, or use a text-based PDF."
                )
        
        return text.strip()
    except HTTPException:
        raise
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

def extract_text_from_pdf_with_gemini(pdf_content):
    """Extract text from image-based PDF using Gemini 2.5 File API"""
    import tempfile
    import time
    
    tmp_path = None
    uploaded_file = None
    
    try:
        # Create temp file
        with tempfile.NamedTemporaryFile(delete=False, suffix='.pdf', mode='wb') as tmp_file:
            tmp_file.write(pdf_content)
            tmp_path = tmp_file.name
        
        # Small delay to ensure file is written
        time.sleep(0.1)
        
        # Upload to Gemini
        uploaded_file = genai.upload_file(tmp_path)
        
        # Wait for processing
        max_wait = 30
        waited = 0
        while uploaded_file.state.name == "PROCESSING" and waited < max_wait:
            time.sleep(1)
            waited += 1
            uploaded_file = genai.get_file(uploaded_file.name)
        
        if uploaded_file.state.name == "FAILED":
            raise Exception("File processing failed")
        
        if uploaded_file.state.name == "PROCESSING":
            raise Exception("File processing timeout")
        
        # Extract text with Gemini 2.5
        model = genai.GenerativeModel('gemini-2.5-flash')
        prompt = "Extract all text from this PDF document. Return only the text content, no additional commentary or formatting."
        
        response = model.generate_content([prompt, uploaded_file])
        
        return response.text.strip()
        
    finally:
        # Cleanup
        if uploaded_file:
            try:
                genai.delete_file(uploaded_file.name)
            except:
                pass
        
        if tmp_path:
            try:
                time.sleep(0.2)
                if os.path.exists(tmp_path):
                    os.unlink(tmp_path)
            except:
                pass

def analyze_image_resume(file_content, mime_type, job_role):
    """Analyze resume from image using Gemini Vision with validation and retry"""
    try:
        from PIL import Image
        import io
        import time
        
        # Validate and preprocess image
        try:
            image = Image.open(io.BytesIO(file_content))
            
            # Validate image
            if image.mode not in ['RGB', 'RGBA', 'L']:
                image = image.convert('RGB')
            
            # Resize if too large (max 4096x4096 for Gemini)
            max_size = 4096
            if image.width > max_size or image.height > max_size:
                ratio = min(max_size / image.width, max_size / image.height)
                new_size = (int(image.width * ratio), int(image.height * ratio))
                image = image.resize(new_size, Image.Resampling.LANCZOS)
                print(f"Resized image to {new_size}")
            
            # Resize if too small (min 100x100)
            min_size = 100
            if image.width < min_size or image.height < min_size:
                ratio = max(min_size / image.width, min_size / image.height)
                new_size = (int(image.width * ratio), int(image.height * ratio))
                image = image.resize(new_size, Image.Resampling.LANCZOS)
                print(f"Upscaled image to {new_size}")
            
            print(f"Image validated: {image.size}, mode: {image.mode}")
            
        except Exception as img_error:
            raise HTTPException(
                status_code=400,
                detail=f"Invalid image file: {str(img_error)}"
            )
        
        prompt = f"""Analyze this resume image for a {job_role} position:

Provide your response in this EXACT JSON structure (no additional text):
{{
    "key_skills": ["skill1", "skill2", "skill3", ...],
    "missing_skills": ["skill1", "skill2", "skill3", ...],
    "improvements": ["tip1", "tip2", "tip3"],
    "overall_score": 85,
    "match_percentage": 75,
    "summary": "A brief summary of the candidate's profile",
    "recommended_job": "Job Title",
    "recommended_job_match": 90,
    "recommended_job_reason": "Why this job is a better fit"
}}

Instructions:
1. key_skills: List the key technical and soft skills found in the resume
2. missing_skills: List important skills for a {job_role} role that are missing
3. improvements: Provide exactly 3 specific improvement tips for the {job_role} position
4. overall_score: Rate the OVERALL RESUME QUALITY from 0-100 (formatting, clarity, structure, completeness - independent of job role)
5. match_percentage: How well does this resume match the {job_role} position specifically (0-100)
6. summary: Write a concise summary of the candidate's strengths
7. recommended_job: Suggest ONE alternative job role that best matches their current skills (can be same as target if it's a perfect fit)
8. recommended_job_match: Match percentage for the recommended job (0-100)
9. recommended_job_reason: Brief explanation why the recommended job is a good fit

IMPORTANT: overall_score should be consistent regardless of job role - it measures resume quality, not job fit. match_percentage measures job fit.

Return ONLY the JSON object, no markdown formatting or additional text."""
        
        # Use Gemini 2.5 Flash (supports vision)
        model = genai.GenerativeModel('gemini-2.5-flash')
        
        generation_config = {
            'temperature': 0.1,
            'top_p': 0.8,
            'top_k': 40,
        }
        
        # Most permissive safety settings
        safety_settings = [
            {"category": "HARM_CATEGORY_HARASSMENT", "threshold": "BLOCK_NONE"},
            {"category": "HARM_CATEGORY_HATE_SPEECH", "threshold": "BLOCK_NONE"},
            {"category": "HARM_CATEGORY_SEXUALLY_EXPLICIT", "threshold": "BLOCK_NONE"},
            {"category": "HARM_CATEGORY_DANGEROUS_CONTENT", "threshold": "BLOCK_NONE"},
        ]
        
        # Retry logic with exponential backoff
        max_retries = 3
        for attempt in range(max_retries):
            try:
                print(f"Attempt {attempt + 1}/{max_retries}")
                
                # Add small delay between retries
                if attempt > 0:
                    delay = 2 ** attempt  # 2, 4 seconds
                    print(f"Waiting {delay}s before retry...")
                    time.sleep(delay)
                
                response = model.generate_content(
                    [prompt, image],
                    generation_config=generation_config,
                    safety_settings=safety_settings,
                    request_options={'timeout': 30}
                )
                
                # Check if response was blocked
                if response.candidates and response.candidates[0].content.parts:
                    print("Success!")
                    return response.text.strip()
                else:
                    finish_reason = response.candidates[0].finish_reason if response.candidates else None
                    print(f"Response blocked with finish_reason: {finish_reason}")
                    if attempt < max_retries - 1:
                        continue
                    else:
                        raise Exception(f"All retries failed. Last finish_reason: {finish_reason}")
                        
            except Exception as e:
                if attempt < max_retries - 1:
                    print(f"Attempt {attempt + 1} failed: {str(e)}")
                    continue
                else:
                    raise
        
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Error analyzing image with Gemini Vision: {str(e)}"
        )

@app.post("/analyze")
async def analyze_resume(
    file: UploadFile = File(...),
    job_role: str = Form(default="Data Science")
):
    """
    Analyze resume file and return AI-powered insights
    
    - Accepts PDF, DOCX, or image files (JPG, PNG)
    - Extracts text from the file or uses vision AI for images
    - Analyzes for specific job role
    - Returns structured JSON with skills, suggestions, and match score
    """
    print(f"\n=== NEW REQUEST ===")
    print(f"File: {file.filename}")
    print(f"Job Role: {job_role}")
    
    # Validate file type
    allowed_extensions = ('.pdf', '.docx', '.jpg', '.jpeg', '.png')
    if not file.filename.lower().endswith(allowed_extensions):
        raise HTTPException(
            status_code=400, 
            detail="Only PDF, DOCX, JPG, and PNG files are supported"
        )
    
    # Read file content
    content = await file.read()
    print(f"File size: {len(content)} bytes")
    
    # Check if it's an image file
    is_image = file.filename.lower().endswith(('.jpg', '.jpeg', '.png'))
    
    try:
        if is_image:
            # Handle image files with Gemini Vision
            print("Processing image file...")
            mime_type = 'image/jpeg' if file.filename.lower().endswith(('.jpg', '.jpeg')) else 'image/png'
            result_text = analyze_image_resume(content, mime_type, job_role)
        elif file.filename.lower().endswith('.pdf'):
            # Try traditional text extraction first
            print("Processing PDF file...")
            text = extract_text_from_pdf(content)
        else:
            # DOCX files
            print("Processing DOCX file...")
            text = extract_text_from_docx(content)
        
        # For non-image files, we need to analyze the extracted text
        # For non-image files, we need to analyze the extracted text
        if not is_image:
            # Validate extracted text
            if not text or len(text.strip()) < 50:
                raise HTTPException(
                    status_code=400, 
                    detail=f"Could not extract sufficient text from file. Extracted {len(text.strip()) if text else 0} characters. Please ensure the file contains readable text and is not image-based or corrupted."
                )
        
            # Prepare prompt for Gemini with custom job role
            prompt = f"""Analyze the following resume for a {job_role} position:

{text}

CRITICAL INSTRUCTIONS:
1. Return ONLY valid, parseable JSON
2. NO markdown code blocks (no ```)
3. NO explanations or additional text
4. Ensure ALL strings are properly escaped
5. Ensure ALL strings are properly terminated with closing quotes
6. Use double quotes (") for all JSON strings, never single quotes
7. Escape any quotes inside string values with backslash (\")

Return this EXACT JSON structure with valid syntax:
{{
    "key_skills": ["skill1", "skill2", "skill3"],
    "missing_skills": ["skill1", "skill2", "skill3"],
    "improvements": ["tip1", "tip2", "tip3"],
    "overall_score": 85,
    "match_percentage": 75,
    "summary": "Brief summary here",
    "recommended_job": "Job Title",
    "recommended_job_match": 90,
    "recommended_job_reason": "Reason here"
}}

CONTENT RULES:
1. key_skills: List 5-10 key technical and soft skills found in the resume
2. missing_skills: List 3-5 important skills for {job_role} that are missing
3. improvements: Provide exactly 3 specific improvement tips for {job_role}
4. Keep all text values SHORT and simple to avoid JSON parsing issues
5. Avoid using quotes, apostrophes, or special characters in text values
4. overall_score: Rate the OVERALL RESUME QUALITY from 0-100 (formatting, clarity, structure, completeness - independent of job role)
5. match_percentage: How well does this resume match the {job_role} position specifically (0-100)
6. summary: Write a concise summary of the candidate's strengths
7. recommended_job: Suggest ONE alternative job role that best matches their current skills (can be same as target if it's a perfect fit)
8. recommended_job_match: Match percentage for the recommended job (0-100)
9. recommended_job_reason: Brief explanation why the recommended job is a good fit

IMPORTANT: overall_score should be consistent regardless of job role - it measures resume quality, not job fit. match_percentage measures job fit.

Return ONLY the JSON object, no markdown formatting or additional text."""
            
            # Use Gemini 2.5 Flash model with retry logic
            model = genai.GenerativeModel('gemini-2.5-flash')
            
            generation_config = {
                'temperature': 0.1,
                'top_p': 0.95,
                'top_k': 40,
                'max_output_tokens': 2048,
            }
            
            # Most permissive safety settings
            safety_settings = [
                {"category": "HARM_CATEGORY_HARASSMENT", "threshold": "BLOCK_NONE"},
                {"category": "HARM_CATEGORY_HATE_SPEECH", "threshold": "BLOCK_NONE"},
                {"category": "HARM_CATEGORY_SEXUALLY_EXPLICIT", "threshold": "BLOCK_NONE"},
                {"category": "HARM_CATEGORY_DANGEROUS_CONTENT", "threshold": "BLOCK_NONE"},
            ]
            
            # Retry logic with exponential backoff (same as image analysis)
            max_retries = 3
            result_text = None
            
            for attempt in range(max_retries):
                try:
                    print(f"Attempt {attempt + 1}/{max_retries}")
                    
                    # Add small delay between retries
                    if attempt > 0:
                        import time
                        delay = 2 ** attempt  # 2, 4 seconds
                        print(f"Waiting {delay}s before retry...")
                        time.sleep(delay)
                    
                    response = model.generate_content(
                        prompt,
                        generation_config=generation_config,
                        safety_settings=safety_settings,
                        request_options={'timeout': 45}
                    )
                    
                    # Check if response was blocked
                    if response.candidates and response.candidates[0].content.parts:
                        result_text = response.text.strip()
                        print(f"✅ Success on attempt {attempt + 1}")
                        break
                    else:
                        finish_reason = response.candidates[0].finish_reason if response.candidates else None
                        print(f"❌ Response blocked with finish_reason: {finish_reason}")
                        if attempt < max_retries - 1:
                            continue
                        else:
                            raise HTTPException(
                                status_code=500,
                                detail=f"AI response was blocked after {max_retries} attempts. This may be due to content in your resume. Try uploading as an image (JPG/PNG) instead, or use a different resume. (Reason: {finish_reason})"
                            )
                            
                except HTTPException:
                    raise
                except Exception as e:
                    if attempt < max_retries - 1:
                        print(f"Attempt {attempt + 1} failed: {str(e)}")
                        continue
                    else:
                        raise
        else:
            # For images, result_text is already set
            pass
    
    except Exception as e:
        print(f"Error in file processing: {str(e)}")
        import traceback
        traceback.print_exc()
        raise HTTPException(
            status_code=500,
            detail=f"Error processing file: {str(e)}"
        )
    
    try:
        
        # Log the raw response for debugging
        print(f"Raw AI response length: {len(result_text)}")
        print(f"Raw AI response preview: {result_text[:500]}...")
        
        # Clean up the response
        result_text = result_text.strip()
        
        # Remove markdown code blocks if present
        if result_text.startswith('```json'):
            result_text = result_text[7:]
        elif result_text.startswith('```'):
            result_text = result_text[3:]
        
        if result_text.endswith('```'):
            result_text = result_text[:-3]
        
        result_text = result_text.strip()
        
        # Try to extract JSON if there's extra text
        if not result_text.startswith('{'):
            # Find the first { and last }
            start = result_text.find('{')
            end = result_text.rfind('}')
            if start != -1 and end != -1:
                result_text = result_text[start:end+1]
                print(f"Extracted JSON from position {start} to {end}")
        
        # Fix common JSON issues
        # Replace smart quotes with regular quotes
        result_text = result_text.replace('"', '"').replace('"', '"')
        result_text = result_text.replace("'", "'").replace("'", "'")
        
        # Try to parse JSON
        try:
            result = json.loads(result_text)
        except json.JSONDecodeError as e:
            # If parsing fails, try to fix common issues
            print(f"First parse attempt failed: {str(e)}")
            print(f"Error at position {e.pos}")
            print(f"Problematic text around error: {result_text[max(0, e.pos-100):min(len(result_text), e.pos+100)]}")
            
            # Try multiple fixing strategies
            import re
            
            # Strategy 1: Fix unterminated strings by finding and completing them
            result_text_fixed = result_text
            
            # Strategy 2: Try to truncate at last valid closing brace
            last_brace = result_text.rfind('}')
            if last_brace > e.pos:
                result_text_fixed = result_text[:last_brace+1]
                print(f"Truncated to last closing brace at position {last_brace}")
            
            # Strategy 3: Escape unescaped quotes in string values
            # This is complex, so we'll try a simpler approach: ask Gemini again
            
            try:
                result = json.loads(result_text_fixed)
                print("✅ Fixed JSON successfully!")
            except json.JSONDecodeError as e2:
                print(f"Second parse attempt also failed: {str(e2)}")
                # Last resort: print full response and raise error
                print(f"FULL RESPONSE:\n{result_text}")
                raise HTTPException(
                    status_code=500,
                    detail=f"AI returned malformed JSON that couldn't be fixed. Error: {str(e)}. Please try again or try a different file format."
                )
        
        # Validate response structure
        required_fields = ["key_skills", "missing_skills", "improvements", "overall_score", "match_percentage", "summary", "recommended_job", "recommended_job_match", "recommended_job_reason"]
        missing_fields = [field for field in required_fields if field not in result]
        
        if missing_fields:
            print(f"Missing fields: {missing_fields}")
            print(f"Available fields: {list(result.keys())}")
            raise ValueError(f"Missing required fields: {', '.join(missing_fields)}")
        
        return result
        
    except json.JSONDecodeError as e:
        print(f"JSON decode error: {str(e)}")
        print(f"Full response text:\n{result_text}")
        raise HTTPException(
            status_code=500,
            detail=f"Failed to parse AI response. The AI returned malformed JSON. Please try again. Error: {str(e)}"
        )
    except HTTPException:
        raise
    except Exception as e:
        print(f"Error analyzing resume: {str(e)}")
        import traceback
        traceback.print_exc()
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

@app.post("/test")
async def test_upload(file: UploadFile = File(...)):
    """Test endpoint to verify file upload works"""
    content = await file.read()
    return {
        "filename": file.filename,
        "size": len(content),
        "content_type": file.content_type
    }
# Resume Analyzer Backend API

FastAPI backend for AI-powered resume analysis using Google Gemini 1.5 Flash.

## 🚀 Features

- PDF and DOCX file support
- Text extraction using PyPDF2 and python-docx
- AI analysis with Google Gemini 1.5 Flash
- CORS enabled for React frontend
- Structured JSON responses
- Error handling and validation

## 📦 Installation

1. Create a virtual environment:
```bash
python -m venv venv
```

2. Activate the virtual environment:
- Windows: `venv\Scripts\activate`
- Mac/Linux: `source venv/bin/activate`

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Set up environment variables:
```bash
copy .env.example .env
```

5. Add your Gemini API key to `.env`:
```
GEMINI_API_KEY=your_actual_api_key_here
```

Get your API key from: https://makersuite.google.com/app/apikey

## 🏃 Running the Server

```bash
uvicorn main:app --reload --port 8000
```

The API will be available at: `http://localhost:8000`

## 📡 API Endpoints

### POST /analyze

Analyze a resume file and get AI-powered insights.

**Request:**
- Method: `POST`
- Content-Type: `multipart/form-data`
- Body: `file` (PDF or DOCX)

**Response:**
```json
{
  "key_skills": ["Python", "TensorFlow", "SQL"],
  "missing_skills": ["Docker", "AWS"],
  "improvements": ["Add more experience in cloud deployment."],
  "overall_score": 82,
  "summary": "Strong technical background with room for improvement"
}
```

### GET /health

Health check endpoint.

**Response:**
```json
{
  "status": "healthy",
  "gemini_configured": true
}
```

### GET /

Root endpoint with API information.

## 🧪 Testing

You can test the API using:

1. **Swagger UI**: http://localhost:8000/docs
2. **ReDoc**: http://localhost:8000/redoc
3. **cURL**:
```bash
curl -X POST "http://localhost:8000/analyze" -F "file=@resume.pdf"
```

## 🔧 Configuration

- **CORS Origins**: Configured for `http://localhost:3000` and `http://localhost:5173`
- **Gemini Model**: Using `gemini-1.5-flash` for fast, efficient analysis
- **File Types**: Supports `.pdf` and `.docx` files

## 📝 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| GEMINI_API_KEY | Google Gemini API key | Yes |

## 🛠️ Tech Stack

- **FastAPI** - Modern web framework
- **Uvicorn** - ASGI server
- **PyPDF2** - PDF text extraction
- **python-docx** - DOCX text extraction
- **google-generativeai** - Gemini API client
- **python-dotenv** - Environment variable management
- **aiofiles** - Async file operations

## 📄 License

MIT

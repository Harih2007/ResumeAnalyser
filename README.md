# 📄 Resume Analyzer Web App

A full-stack AI-powered resume analyzer that extracts text from resumes and provides intelligent insights using Google's Gemini API.

## 🚀 Features

- Upload PDF or DOCX resumes
- AI-powered analysis using Google Gemini
- Extract key skills from resumes
- Identify missing skills
- Get improvement suggestions
- Visual score representation with Chart.js
- Modern, responsive UI with Tailwind CSS

## 📦 Tech Stack

### Frontend
- React 18
- Vite
- Tailwind CSS
- Axios
- Chart.js

### Backend
- FastAPI
- PyPDF2 (PDF text extraction)
- python-docx (DOCX text extraction)
- Google Gemini API
- Python 3.8+

## 🛠️ Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment:
```bash
python -m venv venv
```

3. Activate the virtual environment:
- Windows: `venv\Scripts\activate`
- Mac/Linux: `source venv/bin/activate`

4. Install dependencies:
```bash
pip install -r requirements.txt
```

5. Create a `.env` file and add your Gemini API key:
```
GEMINI_API_KEY=your_actual_api_key_here
```

Get your API key from: https://makersuite.google.com/app/apikey

6. Run the backend server:
```bash
uvicorn main:app --reload --port 8000
```

The backend will be available at `http://localhost:8000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`

## 🎯 Usage

1. Open your browser and go to `http://localhost:3000`
2. Click the upload area or drag and drop a resume (PDF or DOCX)
3. Click "Analyze Resume"
4. View the AI-generated analysis including:
   - Overall score
   - Key skills found
   - Missing skills
   - Improvement suggestions

## 📝 API Endpoints

### POST /analyze
Upload and analyze a resume file.

**Request:**
- Method: POST
- Content-Type: multipart/form-data
- Body: file (PDF or DOCX)

**Response:**
```json
{
  "key_skills": ["Python", "React", "FastAPI"],
  "missing_skills": ["Docker", "Kubernetes"],
  "improvements": ["Add more quantifiable achievements", "Include certifications"],
  "overall_score": 75,
  "summary": "Strong technical background with room for improvement"
}
```

### GET /health
Health check endpoint.

## 🚢 Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed deployment instructions.

### Quick Deploy

**Backend (Railway/Render/Heroku):**
- Set environment variables:
  - `GEMINI_API_KEY=your_api_key`
  - `ALLOWED_ORIGINS=https://your-frontend-url.com`

**Frontend (Vercel/Netlify):**
- Set environment variable:
  - `VITE_API_URL=https://your-backend-url.com`
- Build command: `npm run build`
- Output directory: `dist`

### Features for Production
- ✅ Environment-based configuration
- ✅ CORS properly configured
- ✅ Mobile responsive design
- ✅ Loading animations
- ✅ Error handling
- ✅ Security best practices

## 📄 License

MIT License

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

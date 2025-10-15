# ⚡ Quick Start - Run Locally First

Want to test before deploying? Run it locally in 5 minutes!

---

## 🏃 Backend Setup (2 minutes)

```bash
# Navigate to backend
cd backend

# Create virtual environment
python -m venv venv

# Activate it
# Windows:
venv\Scripts\activate
# Mac/Linux:
# source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Your .env file is already set up with the API key!

# Run the server
uvicorn main:app --reload --port 8000
```

✅ Backend running at: `http://localhost:8000`

Test it: Open `http://localhost:8000/health` in your browser

---

## 🎨 Frontend Setup (2 minutes)

Open a **NEW terminal** (keep backend running):

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Run the dev server
npm run dev
```

✅ Frontend running at: `http://localhost:3000`

---

## 🧪 Test It!

1. Open `http://localhost:3000` in your browser
2. You should see "🤖 AI Resume Analyzer"
3. Upload a resume (PDF or DOCX)
4. Click "Analyze Resume"
5. See the AI results!

---

## 🎯 Sample Resume for Testing

Don't have a resume handy? Create a simple test file:

**test-resume.txt** (save as PDF):
```
John Doe
Data Scientist

Skills:
- Python
- Machine Learning
- SQL
- Data Analysis

Experience:
Data Analyst at Tech Corp (2020-2023)
- Analyzed customer data
- Built predictive models
- Created dashboards

Education:
BS in Computer Science, 2020
```

---

## 🐛 Common Issues

### Backend won't start
```bash
# Make sure you're in the backend folder
cd backend

# Check Python version (need 3.8+)
python --version

# Reinstall dependencies
pip install -r requirements.txt --force-reinstall
```

### Frontend won't start
```bash
# Make sure you're in the frontend folder
cd frontend

# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install

# Try again
npm run dev
```

### "Module not found" errors
```bash
# Backend:
pip install -r requirements.txt

# Frontend:
npm install
```

### Port already in use
```bash
# Backend - use different port:
uvicorn main:app --reload --port 8001

# Frontend - use different port:
npm run dev -- --port 3001
```

---

## ✅ Everything Working?

Great! Now you can:
1. Deploy it (see DEPLOY_NOW.md)
2. Customize the UI
3. Add more features

---

## 🚀 Ready to Deploy?

See **DEPLOY_NOW.md** for step-by-step deployment instructions!

# 🚀 Deploy Your Resume Analyzer - Step by Step

Follow these exact steps to deploy your app in the next 10 minutes!

---

## 📋 Prerequisites

- GitHub account (free)
- Railway account (free) - for backend
- Vercel account (free) - for frontend

---

## Step 1️⃣: Push to GitHub (2 minutes)

Open your terminal in the project folder and run:

```bash
# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Resume Analyzer"

# Create a new repository on GitHub:
# Go to https://github.com/new
# Name it: resume-analyzer
# Don't initialize with README
# Copy the URL (looks like: https://github.com/yourusername/resume-analyzer.git)

# Link to GitHub (replace with YOUR repo URL)
git remote add origin https://github.com/YOUR_USERNAME/resume-analyzer.git

# Push to GitHub
git branch -M main
git push -u origin main
```

✅ **Done!** Your code is now on GitHub.

---

## Step 2️⃣: Deploy Backend to Railway (3 minutes)

1. **Go to [railway.app](https://railway.app)**
   - Click "Login" → Sign in with GitHub

2. **Create New Project**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your `resume-analyzer` repository
   - Click "Add variables"

3. **Add Environment Variables**
   Click "Variables" and add:
   ```
   GEMINI_API_KEY=AIzaSyAbvCOsR-HJiIk_D6hzpsY2SuJMClde7DA
   ```

4. **Configure Root Directory**
   - Click "Settings"
   - Set "Root Directory" to: `backend`
   - Save

5. **Get Your Backend URL**
   - Click "Settings" → "Networking"
   - Click "Generate Domain"
   - Copy the URL (looks like: `https://resume-analyzer-production.up.railway.app`)

✅ **Backend is live!** Save this URL.

---

## Step 3️⃣: Deploy Frontend to Vercel (3 minutes)

1. **Go to [vercel.com](https://vercel.com)**
   - Click "Sign Up" → Sign in with GitHub

2. **Import Project**
   - Click "Add New..." → "Project"
   - Import your `resume-analyzer` repository
   - Click "Import"

3. **Configure Project**
   - Framework Preset: **Vite**
   - Root Directory: Click "Edit" → Enter: `frontend`
   - Build Command: `npm run build`
   - Output Directory: `dist`

4. **Add Environment Variable**
   - Click "Environment Variables"
   - Add:
     ```
     Name: VITE_API_URL
     Value: https://your-backend-url-from-railway.up.railway.app
     ```
   - (Use the URL from Step 2)

5. **Deploy**
   - Click "Deploy"
   - Wait 2-3 minutes
   - Copy your frontend URL (looks like: `https://resume-analyzer.vercel.app`)

✅ **Frontend is live!**

---

## Step 4️⃣: Update CORS (1 minute)

Go back to Railway:

1. Click on your backend project
2. Go to "Variables"
3. Add new variable:
   ```
   ALLOWED_ORIGINS=https://your-frontend-url.vercel.app
   ```
4. Click "Redeploy"

✅ **CORS configured!**

---

## Step 5️⃣: Test Your App! 🎉

1. Open your Vercel URL: `https://your-app.vercel.app`
2. Upload a sample resume (PDF or DOCX)
3. Click "Analyze Resume"
4. See the AI-powered results!

---

## 🐛 Troubleshooting

### "CORS Error" in browser console
- Make sure you added `ALLOWED_ORIGINS` in Railway
- Ensure the URL matches exactly (no trailing slash)
- Redeploy backend

### "API Key Error"
- Check `GEMINI_API_KEY` is set correctly in Railway
- No extra spaces in the key

### "Cannot connect to backend"
- Verify `VITE_API_URL` in Vercel matches Railway URL
- Redeploy frontend

### Backend not starting
- Check Railway logs for errors
- Ensure `backend` folder is set as root directory

---

## 📱 Share Your App!

Your app is now live at:
- **Frontend**: `https://your-app.vercel.app`
- **Backend API**: `https://your-backend.railway.app`

Share the frontend URL with anyone to let them analyze their resumes!

---

## 💰 Costs

Both services are **FREE** for this app:
- Railway: $5 free credit/month (enough for this app)
- Vercel: Unlimited free deployments
- Gemini API: Free tier (15 requests/minute)

---

## 🎯 Next Steps

Want to add features?
- Save analysis history (add Supabase)
- User authentication (add Clerk/Auth0)
- Email reports (add SendGrid)
- Multiple resume comparison
- ATS score calculation

Let me know if you need help with any of these!

---

**Need help?** Check the logs in Railway/Vercel dashboards or ask me!

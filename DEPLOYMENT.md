# 🚀 Deployment Guide - Resume Analyzer

This guide covers deploying both the frontend and backend of the Resume Analyzer app.

---

## 📦 Backend Deployment

### Option 1: Railway (Recommended)

1. **Sign up at [Railway.app](https://railway.app)**

2. **Create a new project**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your repository
   - Select the `backend` folder

3. **Set Environment Variables**
   - Go to Variables tab
   - Add:
     ```
     GEMINI_API_KEY=your_actual_api_key
     ALLOWED_ORIGINS=https://your-frontend-domain.vercel.app
     ```

4. **Deploy**
   - Railway will automatically detect FastAPI and deploy
   - Your backend URL will be: `https://your-app.railway.app`

### Option 2: Render

1. **Sign up at [Render.com](https://render.com)**

2. **Create a new Web Service**
   - Connect your GitHub repository
   - Root Directory: `backend`
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `uvicorn main:app --host 0.0.0.0 --port $PORT`

3. **Set Environment Variables**
   ```
   GEMINI_API_KEY=your_actual_api_key
   ALLOWED_ORIGINS=https://your-frontend-domain.netlify.app
   ```

4. **Deploy**
   - Click "Create Web Service"
   - Your backend URL will be: `https://your-app.onrender.com`

### Option 3: Heroku

1. **Install Heroku CLI and login**
   ```bash
   heroku login
   ```

2. **Create a new app**
   ```bash
   cd backend
   heroku create your-resume-analyzer-api
   ```

3. **Set environment variables**
   ```bash
   heroku config:set GEMINI_API_KEY=your_actual_api_key
   heroku config:set ALLOWED_ORIGINS=https://your-frontend-domain.vercel.app
   ```

4. **Deploy**
   ```bash
   git push heroku main
   ```

---

## 🎨 Frontend Deployment

### Option 1: Vercel (Recommended)

1. **Sign up at [Vercel.com](https://vercel.com)**

2. **Import your project**
   - Click "New Project"
   - Import from GitHub
   - Select your repository
   - Root Directory: `frontend`

3. **Configure Build Settings**
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`

4. **Set Environment Variables**
   - Add variable:
     ```
     VITE_API_URL=https://your-backend.railway.app
     ```

5. **Deploy**
   - Click "Deploy"
   - Your frontend URL will be: `https://your-app.vercel.app`

### Option 2: Netlify

1. **Sign up at [Netlify.com](https://netlify.com)**

2. **Create a new site**
   - Click "Add new site" → "Import an existing project"
   - Connect to GitHub
   - Select your repository
   - Base directory: `frontend`

3. **Configure Build Settings**
   - Build command: `npm run build`
   - Publish directory: `dist`

4. **Set Environment Variables**
   - Go to Site settings → Environment variables
   - Add:
     ```
     VITE_API_URL=https://your-backend.railway.app
     ```

5. **Deploy**
   - Click "Deploy site"
   - Your frontend URL will be: `https://your-app.netlify.app`

### Option 3: GitHub Pages

1. **Update `vite.config.js`**
   ```javascript
   export default defineConfig({
     plugins: [react()],
     base: '/your-repo-name/',
     server: {
       port: 3000
     }
   })
   ```

2. **Install gh-pages**
   ```bash
   cd frontend
   npm install --save-dev gh-pages
   ```

3. **Add deploy scripts to package.json**
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

---

## 🔗 Connecting Frontend to Backend

After deploying both:

1. **Update Backend CORS**
   - Add your frontend URL to `ALLOWED_ORIGINS` environment variable
   - Example: `https://your-app.vercel.app,https://your-app.netlify.app`

2. **Update Frontend API URL**
   - Set `VITE_API_URL` to your backend URL
   - Example: `https://your-backend.railway.app`

3. **Redeploy both services** to apply changes

---

## ✅ Post-Deployment Checklist

- [ ] Backend is accessible at its URL
- [ ] Frontend is accessible at its URL
- [ ] GEMINI_API_KEY is set in backend environment
- [ ] ALLOWED_ORIGINS includes frontend URL
- [ ] VITE_API_URL points to backend URL
- [ ] Test file upload functionality
- [ ] Test resume analysis with a sample PDF/DOCX
- [ ] Check mobile responsiveness
- [ ] Verify CORS is working (no console errors)

---

## 🐛 Troubleshooting

### CORS Errors
- Ensure backend `ALLOWED_ORIGINS` includes your frontend URL
- Check that frontend is using correct backend URL
- Verify no trailing slashes in URLs

### API Key Issues
- Confirm `GEMINI_API_KEY` is set correctly
- Check API key is valid at https://makersuite.google.com/app/apikey
- Ensure no extra spaces in the key

### File Upload Fails
- Check backend logs for errors
- Verify file size limits (default 10MB)
- Ensure file is valid PDF or DOCX

### Build Failures
- Check all dependencies are in package.json/requirements.txt
- Verify Node.js version (use 18.x or higher)
- Verify Python version (use 3.11.x)

---

## 📊 Monitoring

### Backend Health Check
Visit: `https://your-backend-url/health`

Expected response:
```json
{
  "status": "healthy",
  "gemini_configured": true
}
```

### Frontend Check
Visit: `https://your-frontend-url`

Should see the landing page with "AI Resume Analyzer" header.

---

## 💰 Cost Estimates

| Service | Free Tier | Paid Plans |
|---------|-----------|------------|
| Railway | $5 credit/month | $5/month + usage |
| Render | 750 hours/month | $7/month |
| Vercel | Unlimited | $20/month |
| Netlify | 100GB bandwidth | $19/month |
| Gemini API | Free tier available | Pay per use |

---

## 🔒 Security Best Practices

1. **Never commit `.env` files** - Already in `.gitignore`
2. **Use environment variables** for all secrets
3. **Enable HTTPS** - Automatic on Vercel/Netlify/Railway
4. **Limit file upload size** - Already set to 10MB
5. **Validate file types** - Already implemented
6. **Rate limiting** - Consider adding for production

---

## 📚 Additional Resources

- [FastAPI Deployment](https://fastapi.tiangolo.com/deployment/)
- [Vite Deployment](https://vitejs.dev/guide/static-deploy.html)
- [Railway Docs](https://docs.railway.app/)
- [Vercel Docs](https://vercel.com/docs)
- [Gemini API Docs](https://ai.google.dev/docs)

---

**Need help?** Check the logs in your deployment platform's dashboard.

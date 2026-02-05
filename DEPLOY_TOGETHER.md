# 🚀 One-Click Deployment Guide

## Deploy Both Frontend + Backend Together

### Option 1: Render (Recommended - Easiest)

#### Step 1: Push to GitHub
```bash
git add .
git commit -m "Ready for deployment"
git push origin main
```

#### Step 2: Deploy on Render
1. Go to https://render.com/dashboard
2. Click **"New +"** → **"Blueprint"**
3. Connect your GitHub repository
4. Render will automatically detect `render.yaml` and create BOTH services!
5. Add environment variables when prompted:

**Backend Environment Variables:**
```
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secure_secret_key
CLIENT_URL=https://your-frontend-url.onrender.com
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_API_SECRET=your_cloudinary_secret
```

**Frontend Environment Variable:**
```
VITE_API_URL=https://your-backend-url.onrender.com/api
```

#### Step 3: Wait 5-10 Minutes
Both frontend and backend will deploy automatically!

**Your URLs:**
- Frontend: `https://mens-clothing-frontend.onrender.com`
- Backend: `https://mens-clothing-backend.onrender.com`

---

### Option 2: Vercel (Both in One Project)

#### Step 1: Update Configuration
Already configured with `vercel.json`!

#### Step 2: Deploy via Vercel CLI
```bash
npm install -g vercel
vercel --prod
```

Or via Vercel Dashboard:
1. Go to https://vercel.com
2. Import GitHub repository
3. Deploy!

---

## 🔧 After Deployment

### Update Frontend with Backend URL
Once backend is deployed, update frontend environment variable:

**In Render:** 
- Go to Frontend service → Environment → Add:
  ```
  VITE_API_URL=https://mens-clothing-backend.onrender.com/api
  ```

**In Vercel:**
- Project Settings → Environment Variables → Add:
  ```
  VITE_API_URL=https://your-backend-url.onrender.com/api
  ```

### Update Backend with Frontend URL
In Backend service → Environment → Add:
```
CLIENT_URL=https://mens-clothing-frontend.onrender.com
```

### Seed Database
```bash
cd backend
node seedData.js
```

---

## ✅ Login Credentials After Seeding

**Admin:** admin@mensclothing.com / admin123
**User:** john@example.com / user123

---

## 🎉 Done!
Both frontend and backend are now live and connected!

**Need help?** Check service logs in your Render/Vercel dashboard.

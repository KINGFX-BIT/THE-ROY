# Deployment Guide - Men's Clothing E-Commerce

## 🚀 Free Deployment Setup

### Prerequisites
1. MongoDB Atlas account (free): https://cloud.mongodb.com
2. GitHub account
3. Vercel account (free): https://vercel.com
4. Render account (free): https://render.com

---

## 📦 Step 1: Deploy Backend to Render

### 1.1 Push Code to GitHub
```bash
git add .
git commit -m "Prepare for deployment"
git push origin main
```

### 1.2 Create Render Account
- Go to https://render.com
- Sign up with your GitHub account

### 1.3 Create New Web Service
1. Click **"New +"** → **"Web Service"**
2. Connect your GitHub repository
3. Configure:
   - **Name**: `mens-clothing-backend`
   - **Root Directory**: `backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
   - **Plan**: `Free`

### 1.4 Add Environment Variables
In Render dashboard, add these environment variables:
```
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secure_jwt_secret_key
NODE_ENV=production
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_API_SECRET=your_cloudinary_secret
CORS_ORIGIN=https://your-frontend-url.vercel.app
```

### 1.5 Deploy
- Click **"Create Web Service"**
- Wait for deployment (5-10 minutes)
- Copy your backend URL: `https://mens-clothing-backend.onrender.com`

---

## 🎨 Step 2: Deploy Frontend to Vercel

### 2.1 Install Vercel CLI (Optional)
```bash
npm install -g vercel
```

### 2.2 Deploy via Vercel Website
1. Go to https://vercel.com
2. Sign up with GitHub
3. Click **"Add New Project"**
4. Import your repository
5. Configure:
   - **Framework Preset**: `Vite`
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

### 2.3 Add Environment Variable
In Vercel project settings → Environment Variables:
```
VITE_API_URL=https://mens-clothing-backend.onrender.com/api
```

### 2.4 Deploy
- Click **"Deploy"**
- Wait 2-3 minutes
- Your app will be live at: `https://your-app.vercel.app`

---

## 🗄️ Step 3: Setup MongoDB Atlas

### 3.1 Create Cluster
1. Go to https://cloud.mongodb.com
2. Create free M0 cluster
3. Create database user: `kingfx5900_db_user`
4. Network Access: Add `0.0.0.0/0` (allow from anywhere)

### 3.2 Get Connection String
1. Click **"Connect"** → **"Connect your application"**
2. Copy connection string:
```
mongodb+srv://kingfx5900_db_user:<password>@cluster0.xxxxx.mongodb.net/mens_clothing_db?retryWrites=true&w=majority
```
3. Replace `<password>` with your actual password

### 3.3 Seed Database
Once backend is deployed, run locally:
```bash
cd backend
node seedData.js
```

---

## 🔄 Alternative: Deploy via CLI

### Deploy Frontend (Vercel)
```bash
cd frontend
vercel --prod
```

### Deploy Backend (Render)
- Render automatically deploys on git push to main branch

---

## 📝 Update CORS in Backend

Update `backend/server.js` to allow your Vercel domain:
```javascript
const cors = require('cors');
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  credentials: true
}));
```

---

## ✅ Final Checklist

- [ ] MongoDB Atlas cluster created
- [ ] Backend deployed on Render
- [ ] Frontend deployed on Vercel
- [ ] Environment variables configured
- [ ] Database seeded with sample data
- [ ] CORS configured correctly
- [ ] Test login: admin@mensclothing.com / admin123

---

## 🌐 Your Live URLs

**Frontend**: `https://your-app.vercel.app`
**Backend API**: `https://mens-clothing-backend.onrender.com`
**MongoDB**: `MongoDB Atlas Cloud`

---

## 🆓 Free Tier Limits

**Vercel**:
- Unlimited deployments
- 100 GB bandwidth/month
- Automatic HTTPS

**Render**:
- 750 hours/month (enough for 1 app)
- 512 MB RAM
- App sleeps after 15 min inactivity

**MongoDB Atlas**:
- 512 MB storage
- Shared CPU
- Unlimited connections

---

## 🔧 Troubleshooting

### Backend not responding
- Render free tier sleeps after 15 min → First request wakes it (30s delay)
- Check Render logs for errors

### Frontend can't connect to backend
- Verify VITE_API_URL in Vercel environment variables
- Check CORS settings in backend

### Database connection failed
- Verify MongoDB connection string
- Check network access in MongoDB Atlas (0.0.0.0/0)

---

## 📱 Mobile Responsive
Your app is fully responsive and works on:
- Desktop browsers
- Tablets
- Mobile devices

---

**Need help? Check the logs:**
- Vercel: Project → Deployments → View Logs
- Render: Dashboard → Logs
- MongoDB: Atlas → Metrics

🎉 **Congratulations! Your e-commerce app is live!**

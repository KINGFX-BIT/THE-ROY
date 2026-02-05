#!/bin/bash

echo "🚀 Deploying Men's Clothing E-Commerce App..."
echo ""

# Stage all changes
echo "📦 Staging files..."
git add .

# Commit changes
echo "💾 Committing changes..."
git commit -m "Deploy: Frontend + Backend"

# Push to GitHub
echo "⬆️  Pushing to GitHub..."
git push origin main

echo ""
echo "✅ Pushed to GitHub!"
echo ""
echo "📋 Next Steps:"
echo "1. Go to https://render.com/dashboard"
echo "2. Click 'New +' → 'Blueprint'"
echo "3. Select your repository"
echo "4. Render will deploy BOTH frontend and backend automatically!"
echo ""
echo "⏱️  Deployment will take 5-10 minutes"
echo "🌐 Your apps will be live at:"
echo "   Frontend: https://mens-clothing-frontend.onrender.com"
echo "   Backend:  https://mens-clothing-backend.onrender.com"
echo ""

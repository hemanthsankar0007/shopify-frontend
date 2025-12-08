# Deployment Guide - Shopify Frontend

This guide explains how to deploy your React frontend to Vercel.

---

## Prerequisites

- ✅ Frontend code is ready (axios configured correctly)
- ✅ Backend is running on Render: `https://shopify-backend-pdoc.onrender.com`
- ✅ `.env.production` file contains the backend URL

---

## Option 1: Deploy to Vercel (Recommended)

### Step 1: Install Vercel CLI (Optional)

```bash
npm install -g vercel
```

### Step 2A: Deploy via Vercel Dashboard (Easiest)

1. **Go to [vercel.com](https://vercel.com)** and sign in with GitHub

2. **Click "New Project"**

3. **Import your GitHub repository:**
   - Select: `hemanthsankar0007/shopify-frontend`
   - Click "Import"

4. **Configure Project Settings:**
   - **Framework Preset:** Create React App
   - **Root Directory:** `./` (leave as default)
   - **Build Command:** `npm run build`
   - **Output Directory:** `build`

5. **Add Environment Variable:**
   - Click "Environment Variables"
   - Add:
     - **Name:** `REACT_APP_API_URL`
     - **Value:** `https://shopify-backend-pdoc.onrender.com`
     - **Environment:** Production (and Preview if you want)

6. **Click "Deploy"**

7. **Wait for deployment to complete** (usually 1-3 minutes)

8. **Your app will be live at:** `https://your-project-name.vercel.app`

### Step 2B: Deploy via Vercel CLI (Alternative)

```bash
# In your project directory
cd /path/to/shopify-frontend

# Login to Vercel
vercel login

# Deploy to production
vercel --prod

# Follow the prompts:
# - Set up and deploy? Yes
# - Which scope? Your account
# - Link to existing project? No
# - Project name? shopify-frontend (or your choice)
# - Directory? ./ (current directory)
# - Override settings? No
```

**After first deployment, set environment variable:**

```bash
# Set production environment variable
vercel env add REACT_APP_API_URL production
# Enter value: https://shopify-backend-pdoc.onrender.com

# Redeploy to apply the environment variable
vercel --prod
```

---

## Option 2: Deploy to Netlify

### Via Netlify Dashboard

1. **Go to [netlify.com](https://netlify.com)** and sign in

2. **Click "Add new site" → "Import an existing project"**

3. **Connect to GitHub:**
   - Select: `hemanthsankar0007/shopify-frontend`

4. **Configure Build Settings:**
   - **Build command:** `npm run build`
   - **Publish directory:** `build`

5. **Add Environment Variables:**
   - Go to "Site settings" → "Environment variables"
   - Add:
     - **Key:** `REACT_APP_API_URL`
     - **Value:** `https://shopify-backend-pdoc.onrender.com`

6. **Click "Deploy site"**

7. **Your app will be live at:** `https://your-site-name.netlify.app`

---

## Important: Update Backend CORS Settings

After deployment, you **must** update your backend to accept requests from your new frontend domain.

### Backend Configuration Needed (on Render)

Update your backend's CORS configuration to include your Vercel/Netlify domain:

```javascript
// In your backend code (e.g., app.js or server.js)
const cors = require('cors');

app.use(cors({
  origin: [
    'https://your-project-name.vercel.app',    // ← Add your Vercel URL
    'https://your-site-name.netlify.app',      // ← Or your Netlify URL
    'http://localhost:3000'                     // Keep for local development
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Cookie configuration (should already be set)
res.cookie('token', token, {
  httpOnly: true,
  secure: true,                    // Required for production
  sameSite: 'none',               // Required for cross-domain
  maxAge: 7 * 24 * 60 * 60 * 1000
});
```

**After updating backend:**
1. Commit and push changes to your backend repository
2. Render will automatically redeploy your backend
3. Test your frontend again

---

## Verification Steps

After deployment, verify everything works:

### 1. Check Environment Variables
- Visit your Vercel/Netlify dashboard
- Confirm `REACT_APP_API_URL` is set to `https://shopify-backend-pdoc.onrender.com`

### 2. Test API Calls
- Open your deployed site in a browser
- Open Developer Tools (F12) → Console
- Try to:
  - Browse products
  - Login/Register
  - Add items to cart

### 3. Check for CORS Errors
- Open Developer Tools → Console
- Look for any red CORS errors
- If you see CORS errors, update backend CORS configuration (see above)

### 4. Test Authentication
- Try logging in
- Check if cookies are saved (Developer Tools → Application → Cookies)
- Navigate to protected routes (profile, orders)

---

## Troubleshooting

### Issue: API calls return 404
**Solution:** Verify `REACT_APP_API_URL` is set correctly in Vercel/Netlify environment variables

### Issue: CORS errors persist
**Solution:** 
1. Verify backend CORS allows your frontend domain
2. Check backend has `credentials: true`
3. Verify cookies use `sameSite: 'none'` and `secure: true`

### Issue: Authentication doesn't work
**Solution:**
1. Check cookies in Developer Tools
2. Verify backend sets cookies with correct options
3. Ensure both frontend and backend use HTTPS

### Issue: Build fails on Vercel
**Solution:**
1. Check build logs in Vercel dashboard
2. Verify `package.json` has correct dependencies
3. Try building locally first: `npm run build`

---

## Continuous Deployment

Once set up, any push to your main branch will automatically trigger a new deployment:

1. Make changes to your code
2. Commit and push to GitHub:
   ```bash
   git add .
   git commit -m "Your changes"
   git push origin main
   ```
3. Vercel/Netlify will automatically:
   - Detect the push
   - Run build
   - Deploy to production

---

## Custom Domain (Optional)

### Add Custom Domain to Vercel

1. Go to your project in Vercel dashboard
2. Click "Settings" → "Domains"
3. Enter your domain name
4. Follow instructions to update DNS records
5. Wait for DNS propagation (can take up to 48 hours)

### Add Custom Domain to Netlify

1. Go to "Site settings" → "Domain management"
2. Click "Add custom domain"
3. Enter your domain
4. Configure DNS records as instructed

---

## Summary

**Quick Steps:**
1. ✅ Deploy to Vercel/Netlify (use dashboard - easiest)
2. ✅ Set environment variable: `REACT_APP_API_URL=https://shopify-backend-pdoc.onrender.com`
3. ✅ Update backend CORS to allow your frontend domain
4. ✅ Test all features (products, login, cart, orders)

Your frontend is correctly configured - just deploy and update backend CORS! 🚀

# Deployment Guide

This guide covers deploying the To-Do application to production environments.

## 🌐 Production Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    User Browser                         │
└──────────────────────┬──────────────────────────────────┘
                       │
        ┌──────────────┴──────────────┐
        │                             │
┌───────▼──────────┐       ┌──────────▼────────┐
│  Frontend        │       │  Backend         │
│  (Vercel/       │       │  (Heroku/        │
│   Netlify)      │       │   Railway/       │
│                 │       │   Render)        │
└────────┬────────┘       └────────┬─────────┘
         │                         │
         └─────────────┬───────────┘
                       │
            ┌──────────▼──────────┐
            │   MongoDB Atlas    │
            │   (Cloud)          │
            └────────────────────┘
```

## 📦 Backend Deployment

### Option 1: Heroku (Recommended for beginners)

**Prerequisites:**
- Heroku account (https://www.heroku.com)
- Heroku CLI installed

**Steps:**

1. **Create Heroku app:**
   ```bash
   heroku create your-app-name
   ```

2. **Set environment variables:**
   ```bash
   heroku config:set MONGODB_URI=mongodb+srv://...
   heroku config:set NODE_ENV=production
   heroku config:set CORS_ORIGIN=https://your-frontend-url.com
   ```

3. **Deploy:**
   ```bash
   git push heroku main
   ```

4. **Check logs:**
   ```bash
   heroku logs --tail
   ```

### Option 2: Railway (Modern Alternative)

1. Connect GitHub repository
2. Create new project
3. Add MongoDB plugin
4. Set environment variables
5. Deploy automatically on push

### Option 3: Render

1. Create new Web Service
2. Connect GitHub repository
3. Set build command: `npm install`
4. Set start command: `npm start`
5. Add environment variables
6. Deploy

## 🎨 Frontend Deployment

### Option 1: Vercel (Recommended)

**Prerequisites:**
- Vercel account (https://vercel.com)

**Steps:**

1. **Import project:**
   - Visit vercel.com
   - Click "Import Project"
   - Select GitHub repository

2. **Configure:**
   - Framework: React
   - Root Directory: frontend
   - Add environment variables

3. **Deploy:**
   - Vercel automatically deploys on push
   - Custom domain can be added

### Option 2: Netlify

1. Create Netlify account
2. Connect GitHub
3. Build command: `npm run build`
4. Publish directory: `build`
5. Add environment variables
6. Deploy

### Option 3: GitHub Pages

1. Add to `package.json`:
   ```json
   "homepage": "https://username.github.io/repo-name"
   ```

2. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```

3. Add scripts:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d build"
   ```

4. Deploy:
   ```bash
   npm run deploy
   ```

## 🗄️ Database Deployment

### MongoDB Atlas (Cloud)

1. **Create Account:**
   - Visit https://www.mongodb.com/cloud/atlas
   - Sign up for free account

2. **Create Cluster:**
   - Choose free tier
   - Select region close to your users
   - Complete setup

3. **Create Database User:**
   - Go to Database Access
   - Add new database user
   - Save username and password

4. **Get Connection String:**
   - Click "Connect"
   - Choose "Connect your application"
   - Copy connection string
   - Replace `<username>` and `<password>`

5. **Update Backend:**
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/todo-app?retryWrites=true&w=majority
   ```

## ⚙️ Pre-Deployment Checklist

### Backend
- [ ] All environment variables set
- [ ] CORS_ORIGIN set to production frontend URL
- [ ] NODE_ENV set to production
- [ ] MongoDB connection string verified
- [ ] No console.log() statements (use proper logging)
- [ ] Error handling in place
- [ ] Rate limiting configured (optional)

### Frontend
- [ ] REACT_APP_API_URL updated to production backend
- [ ] Remove development dependencies
- [ ] Build process tested locally
- [ ] Console errors resolved
- [ ] Mobile responsiveness verified
- [ ] Analytics configured (optional)

### General
- [ ] .env files not in git
- [ ] .gitignore configured properly
- [ ] README updated
- [ ] API documentation ready
- [ ] Security review completed

## 🚀 Deployment Steps

### Step 1: Prepare Code

```bash
# Update version
npm version patch

# Test build locally
npm run build

# Check for errors
npm run lint  # if configured
```

### Step 2: Deploy Backend

**If using Heroku:**
```bash
git push heroku main
heroku logs --tail
```

**If using Railway/Render:**
- Commit and push to GitHub
- Platform auto-deploys

### Step 3: Get Backend URL

After deployment, note the production URL:
- Heroku: `https://your-app-name.herokuapp.com`
- Railway: `https://your-app-name.up.railway.app`
- Render: `https://your-app-name.onrender.com`

### Step 4: Update Frontend

Update `REACT_APP_API_URL` in environment:
```env
REACT_APP_API_URL=https://your-backend-url/api
```

### Step 5: Deploy Frontend

**If using Vercel:**
- Push to GitHub
- Vercel auto-deploys

**If using Netlify:**
- Connect GitHub
- Auto-deploys on push

**If using GitHub Pages:**
```bash
npm run deploy
```

### Step 6: Verify Deployment

1. Visit frontend URL
2. Create a test task
3. Check if task appears
4. Verify all features work
5. Check browser console for errors
6. Test on mobile devices

## 📊 Monitoring & Maintenance

### Backend Monitoring

**Heroku:**
```bash
heroku logs --tail
heroku ps:scale web=1
```

**Railway/Render:**
- Dashboard shows logs
- Automatic restart on failures

### Database Monitoring

**MongoDB Atlas:**
1. Go to Monitoring tab
2. Check connection metrics
3. Monitor disk usage
4. Review slow queries

### Frontend Monitoring

- Use Google Analytics
- Monitor Core Web Vitals
- Check error tracking (Sentry)
- Monitor uptime

## 🔒 Security Considerations

1. **Never commit .env files** to git
2. **Use environment variables** for secrets
3. **Enable HTTPS** everywhere
4. **Configure CORS** properly
5. **Use strong MongoDB passwords**
6. **Enable IP whitelist** (MongoDB)
7. **Regular backups** of database
8. **Monitor API rate limits**

## 🐛 Common Deployment Issues

### Backend Issues

**Error: "Cannot find module"**
- Ensure all dependencies in package.json
- Run `npm install` before deploying

**Error: "MongoDB connection failed"**
- Verify MONGODB_URI is correct
- Check MongoDB user credentials
- Ensure IP whitelist includes deployment server

**Error: "CORS error"**
- Check CORS_ORIGIN matches frontend URL
- Restart backend after updating

### Frontend Issues

**Error: "Cannot connect to backend"**
- Verify REACT_APP_API_URL is set correctly
- Check backend is running and accessible
- Verify CORS settings

**Error: "Blank page"**
- Check browser console for errors
- Verify API calls in Network tab
- Clear cache and rebuild

**Error: "Build fails"**
- Check Node.js version compatibility
- Remove node_modules and reinstall
- Check for syntax errors

## 📈 Performance Optimization

### Backend
- Enable gzip compression
- Add database indexing
- Implement caching
- Use CDN for static files
- Monitor API response times

### Frontend
- Code splitting
- Lazy loading components
- Image optimization
- Minification
- Service workers for offline support

## 📚 Additional Resources

- [Heroku Documentation](https://devcenter.heroku.com/)
- [Railway Documentation](https://docs.railway.app/)
- [Render Documentation](https://render.com/docs/)
- [Vercel Documentation](https://vercel.com/docs/)
- [Netlify Documentation](https://docs.netlify.com/)
- [MongoDB Atlas](https://docs.atlas.mongodb.com/)

## ✅ Post-Deployment

1. Update repository with deployed URLs
2. Update README with live links
3. Announce deployment
4. Monitor for issues
5. Gather user feedback
6. Plan next features

---

**Your app is now live! 🎉**

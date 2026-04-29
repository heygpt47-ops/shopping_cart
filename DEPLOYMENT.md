# Deployment Guide - ShopDSA to Vercel

## What is Vercel?

Vercel is a cloud platform that automatically deploys your Next.js app with zero configuration. Perfect for college projects!

## Prerequisites

- GitHub account (for easy deployment)
- OR Vercel CLI installed (`npm install -g vercel`)

## Method 1: GitHub + Vercel Web Dashboard (Easiest)

### Step 1: Prepare Git Repository

```bash
git init
git add .
git commit -m "Initial commit: ShopDSA project"
git remote add origin https://github.com/yourusername/ShopDSA.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy on Vercel

1. Go to https://vercel.com/new
2. Click "Continue with GitHub"
3. Find and select `ShopDSA` repository
4. Framework preset should auto-select "Next.js"
5. Click "Deploy"
6. Wait 2-3 minutes...
7. Your site is live! 

**Your URL will be:** `shoposa-yourusername.vercel.app` (or custom domain)

---

## Method 2: Vercel CLI (Advanced)

### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

### Step 2: Deploy

```bash
cd /path/to/ShopDSA
vercel
```

### Step 3: Follow Prompts

```
? Set up and deploy "~/ShopDSA"? [Y/n] Y
? Which scope do you want to deploy to? (Your Account)
? Link to existing project? [y/N] N
? What's your project's name? shoposa
? In which directory is your code located? ./
? Want to modify these settings? [y/N] N
```

Done! Your live URL will appear.

---

## What's Included (Already Configured)

 `package.json` - Dependencies & scripts  
 `next.config.js` - Next.js configuration  
 `vercel.json` - Vercel deployment settings  
 `.gitignore` - Ignore node_modules, build files  
 `.eslintrc.json` - Code quality rules  
 `pages/` - React components  
 `public/` - Static files  
 `styles/` - Global CSS

## After Deployment

### Track Your Site

- Dashboard: https://vercel.com/dashboard
- Production URL: `shoposa-yourusername.vercel.app`
- Real-time logs & analytics

### Update Code

```bash
git commit -am "Feature: Add new DSA concept"
git push origin main
# Vercel auto-deploys! 
```

### Custom Domain

1. Go to Vercel dashboard
2. Click project → Settings → Domains
3. Add your custom domain
4. Follow DNS instructions

---

## Troubleshooting

### "npm ERR! 404 Not Found"

- Solution: Delete `package-lock.json` and `node_modules/`
- Then: `npm install`

### "Build failed"

- Check logs in Vercel dashboard
- Ensure `pages/` directory exists
- Verify `next.config.js` syntax

### "Site shows blank"

- Hard refresh: `Ctrl+F5` (Windows) or `Cmd+Shift+R` (Mac)
- Check browser console for errors

---

## Performance Tips

- Images in `/public` folder are auto-optimized
- CSS is automatically minified
- Your site will be cached on Vercel's CDN globally

---

## Questions?

- Vercel Docs: https://vercel.com/docs
- Next.js Docs: https://nextjs.org/docs
- Email Vercel Support (Pro plan)

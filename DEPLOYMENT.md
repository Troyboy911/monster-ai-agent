# Deployment Guide

## GitHub Setup

### 1. Connect GitHub Integration
1. Open the admin dashboard in your app
2. Navigate to the Integrations panel (right sidebar)
3. Click "Connect GitHub"
4. Enter your GitHub Personal Access Token:
   - Go to https://github.com/settings/tokens
   - Generate new token (classic)
   - Select scopes: `repo`, `workflow`
   - Copy and paste the token

### 2. Push to GitHub
Once connected:
1. In the Integrations panel, select a repository or create a new one
2. Choose a branch (or create new)
3. The integration allows you to:
   - Commit files directly
   - Create pull requests
   - Manage branches

Alternatively, you can manually push:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

## Netlify Auto-Deploy

### Option 1: Connect GitHub Repo (Recommended)
1. Go to [Netlify](https://app.netlify.com)
2. Click "Add new site" → "Import an existing project"
3. Choose "Deploy with GitHub"
4. Authorize Netlify to access your repositories
5. Select your repository
6. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
7. Click "Deploy site"

Netlify will now automatically deploy on every push to your main branch!

### Option 2: Manual Deploy
1. Build locally: `npm run build`
2. Drag and drop the `dist` folder to Netlify dashboard

### Option 3: Netlify CLI
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod
```

## Environment Variables on Netlify

If your app uses environment variables:
1. Go to Site settings → Environment variables
2. Add your variables (e.g., API keys)
3. Redeploy for changes to take effect

## Custom Domain
1. In Netlify dashboard: Site settings → Domain management
2. Add custom domain
3. Configure DNS records as instructed

## Continuous Deployment
Once connected, Netlify automatically:
- Deploys on every git push to main
- Creates preview deployments for pull requests
- Provides deploy previews with unique URLs

## Build Status Badge
Add to README.md:
```markdown
[![Netlify Status](https://api.netlify.com/api/v1/badges/YOUR_SITE_ID/deploy-status)](https://app.netlify.com/sites/YOUR_SITE_NAME/deploys)
```

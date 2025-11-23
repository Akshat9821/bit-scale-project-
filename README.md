# Bitscale Dashboard - CRM Application

A modern CRM dashboard built with React, TypeScript, and Vite.

## Features

- **Contacts Management** - Full CRUD operations for contacts
- **Companies Management** - Track company information
- **Deals Pipeline** - Monitor sales opportunities with stages
- **Activities Tracking** - Log calls, emails, meetings, notes, and tasks
- **Dashboard** - Real-time stats and quick actions
- **Local Storage** - Data persists in browser localStorage

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

## Deploy to Vercel

### Option 1: Deploy via Vercel CLI (Recommended)

1. **Install Vercel CLI** (if not already installed):
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```

3. **Deploy**:
   ```bash
   vercel
   ```
   
   Follow the prompts:
   - Set up and deploy? **Yes**
   - Which scope? (Select your account)
   - Link to existing project? **No**
   - Project name? (Press Enter for default or enter custom name)
   - Directory? (Press Enter for `./`)
   - Override settings? **No**

4. **Deploy to Production**:
   ```bash
   vercel --prod
   ```

### Option 2: Deploy via GitHub

1. **Initialize Git** (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. **Push to GitHub**:
   - Create a new repository on GitHub
   - Push your code:
     ```bash
     git remote add origin <your-github-repo-url>
     git branch -M main
     git push -u origin main
     ```

3. **Deploy on Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Vite and configure everything
   - Click "Deploy"

## Configuration

The `vercel.json` file is already configured with:
- Build command: `npm run build`
- Output directory: `dist`
- Framework: `vite`
- Rewrites for React Router client-side routing

## Notes

- All data is stored in browser localStorage (client-side only)
- For production use, consider integrating with a backend API
- The app uses React Router for navigation



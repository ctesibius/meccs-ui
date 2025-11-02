# Vercel Deployment Guide

This guide explains how to deploy applications using the private `@ctesibius/meccs-ui` package on Vercel.

## 🔐 Authentication Setup

Vercel needs authentication to access your private GitHub package during deployment.

### 1. Add GitHub Token to Vercel

**Via Vercel Dashboard:**
1. Go to your Vercel project
2. Settings → Environment Variables
3. Click "Add New"
4. Add:
   - **Name:** `GITHUB_TOKEN`
   - **Value:** Your GitHub Personal Access Token
   - **Environments:** Production, Preview, Development (select all)
5. Click "Save"

**Via Vercel CLI:**
```bash
vercel env add GITHUB_TOKEN
# Follow prompts to add to different environments
```

**Important:** Your GitHub token must have `read:packages` scope.

### 2. Create .npmrc File

Create `.npmrc` in your project root (this gets committed):

```bash
@ctesibius:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

**Key:** Use `${GITHUB_TOKEN}` placeholder - the actual token comes from environment variables

### 3. Add Token to .env File (Local Development)

Create or update `.env` file in your project root (NOT committed):

```bash
GITHUB_TOKEN=your_actual_github_token_here
```

**Make sure `.env` is in `.gitignore`:**
```bash
# .gitignore
.env
.env.local
.env*.local
node_modules
```

**Important for Local Development:**

npm doesn't automatically expand environment variables in `.npmrc`. You need to:

**Option 1: Use a script (Recommended)**
```bash
# In package.json
{
  "scripts": {
    "postinstall": "npm run configure-npm",
    "configure-npm": "cat > .npmrc <<< '@ctesibius:registry=https://npm.pkg.github.com\n//npm.pkg.github.com/:_authToken='$(cat .env | grep GITHUB_TOKEN | cut -d= -f2)",
    "view-package": "export GITHUB_TOKEN=$(cat .env | grep GITHUB_TOKEN | cut -d= -f2) && npm view @ctesibius/meccs-ui"
  }
}

# Or simply export before running commands
export GITHUB_TOKEN=$(cat .env | grep GITHUB_TOKEN | cut -d= -f2)
npm install @ctesibius/meccs-ui
npm view @ctesibius/meccs-ui  # View package details
```

**Option 2: Hardcode token in .npmrc (local only)**
```bash
# .npmrc (don't commit this version)
@ctesibius:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=your_token_here
```

**Note:** Vercel and other CI/CD platforms automatically expand `${GITHUB_TOKEN}` from environment variables!

### 4. Commit .npmrc (Not .env!)

**Important:** Only commit `.npmrc`, NOT `.env`

```bash
# Commit .npmrc (has placeholder)
git add .npmrc
git commit -m "Add .npmrc for GitHub Packages authentication"
git push

# DO NOT commit .env (contains actual token)
# It's already in .gitignore
```

**How it works:**
- `.npmrc` uses `${GITHUB_TOKEN}` placeholder
- Local dev: reads from `.env` file
- Vercel: reads from Vercel environment variables
- Same `.npmrc` file works for both!

## 🚀 Deployment Process

### During Build

Vercel will:
1. Read your `.npmrc` file
2. Replace `${GITHUB_TOKEN}` with the actual token from environment variables
3. Authenticate with GitHub Packages
4. Install `@ctesibius/meccs-ui`
5. Build your application

### Verify It Works

After deployment:
1. Check build logs in Vercel
2. Look for: `added 1 package` from `@ctesibius/meccs-ui`
3. Build should succeed without 401 errors

## 🔧 Troubleshooting

### Error: 401 Unauthorized

**Problem:** Vercel can't authenticate with GitHub Packages

**Solutions:**
1. Verify `GITHUB_TOKEN` is set in Vercel environment variables
2. Check token has `read:packages` scope
3. Verify you have access to the private package (check GitHub repository settings)
4. Check `.npmrc` uses `${GITHUB_TOKEN}` not actual token

### Error: Package not found

**Problem:** Package access not granted

**Solution:**
1. Go to: https://github.com/ctesibius/meccs-ui/settings/access
2. Verify your GitHub account (used by Vercel) has access
3. If using organization, check organization package settings

### Checking Environment Variables

```bash
# Via Vercel CLI
vercel env ls

# Should show GITHUB_TOKEN
```

## 📋 Setup Checklist

### Initial Setup

- [ ] Create GitHub Personal Access Token with `read:packages` scope
- [ ] Add `GITHUB_TOKEN` to Vercel environment variables
- [ ] Create `.npmrc` with `${GITHUB_TOKEN}` placeholder
- [ ] Commit `.npmrc` to repository
- [ ] Deploy to Vercel
- [ ] Verify build succeeds
- [ ] Check build logs for package installation

### Per Environment

Set `GITHUB_TOKEN` for:
- [ ] Production
- [ ] Preview
- [ ] Development

### Security

- [ ] Never commit actual token to `.npmrc`
- [ ] Use `${GITHUB_TOKEN}` placeholder
- [ ] Store token only in Vercel environment variables
- [ ] Rotate token periodically
- [ ] Limit token scope to `read:packages` only

## 💡 Best Practices

### 1. Separate Tokens

Create different tokens for:
- Your local development
- Your Vercel deployment
- Your CI/CD pipeline

### 2. Organization Accounts

If deploying from a GitHub organization:
1. Create organization-level token
2. Grant package access to organization
3. Use organization token in Vercel

### 3. Token Rotation

Regularly rotate tokens:
1. Generate new token
2. Update Vercel environment variable
3. Delete old token
4. Redeploy

## 📝 Example Projects

### Next.js Project

```typescript
// package.json
{
  "dependencies": {
    "@ctesibius/meccs-ui": "^1.0.0"
  }
}

// .npmrc (in project root)
@ctesibius:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

### Vite/React Project

```typescript
// package.json
{
  "dependencies": {
    "@ctesibius/meccs-ui": "^1.0.0"
  }
}

// .npmrc
@ctesibius:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

## 🔗 Related Docs

- [Customer Setup Guide](./CUSTOMER_SETUP.md)
- [Publishing Guide](./PUBLISHING.md)
- [GitHub Packages Docs](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry)
- [Vercel Environment Variables](https://vercel.com/docs/concepts/projects/environment-variables)

---

**Need help?** Check Vercel build logs or GitHub repository settings for authentication issues.


# Publishing Guide

This guide covers publishing the MECCS UI library to GitHub Packages and managing customer access.

## 📦 GitHub Packages Setup

### 1. Create GitHub Repository

```bash
# Create a new repository on GitHub
# Repository name: meccs-ui
# Description: A comprehensive design system UI library
# Visibility: Private (for private packages)
```

### 2. Configure Package Registry

**Update `packages/ui/package.json`:**
```json
{
  "name": "@ctesibius/meccs-ui",
  "version": "1.0.0",
  "publishConfig": {
    "registry": "https://npm.pkg.github.com"
  },
  "repository": {
    "type": "git",
    "url": "https://github.com/ctesibius/meccs-ui.git",
    "directory": "packages/ui"
  }
}
```

**Current configuration:**
- Package: `@ctesibius/meccs-ui`
- Repository: `https://github.com/ctesibius/meccs-ui.git`

## 🔐 Authentication Setup

### 1. Create Personal Access Token

1. Go to GitHub Settings → Developer settings → Personal access tokens
2. Click "Generate new token (classic)"
3. Select scopes:
   - `write:packages` - Upload packages
   - `read:packages` - Download packages
   - `repo` - Access private repositories
4. Copy the token (you won't see it again!)

### 2. Configure npm Authentication

**Create `.npmrc` file in project root:**
```bash
# .npmrc
@ctesibius:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=YOUR_TOKEN_HERE
```

**Or configure globally:**
```bash
npm config set @ctesibius:registry https://npm.pkg.github.com
npm config set //npm.pkg.github.com/:_authToken YOUR_TOKEN_HERE
```

## 🚀 Publishing Process

### 1. Build the Library

```bash
# Build the library package
npm run build:ui

# Verify build output
ls packages/ui/dist/
# Should contain: index.js, index.esm.js, index.d.ts, styles/
```

### 2. Version Management

**Update version in `packages/ui/package.json`:**
```json
{
  "version": "1.0.1"  // Increment version
}
```

**Version types:**
- `1.0.1` - Patch (bug fixes)
- `1.1.0` - Minor (new features)
- `2.0.0` - Major (breaking changes)

### 3. Publish Package

```bash
# Navigate to library package
cd packages/ui

# Publish to GitHub Packages
npm publish

# Or from root directory
npm publish --workspace=packages/ui
```

### 4. Verify Publication

```bash
# Check published package
npm view @ctesibius/meccs-ui

# Should show package details and version
```

## 👥 Customer Access Management

### 🔒 How Access Control Works

**Important:** GitHub does NOT notify you when someone tries to install your private package. They simply get a `401 Unauthorized` error.

**You must proactively approve customers:**

### 1. Grant Access to Customers

**Method 1: Package-Only Access (Recommended)**
🔒 **Recommended for protecting your source code**

⚠️ **Important:** If you get "Can't grant permissions to unknown collaborator", you must first add them as a repository collaborator (see Method 2, then return here).

1. Customer contacts you requesting access
2. Go to: `https://github.com/ctesibius/meccs-ui/packages`
3. Click on `@ctesibius/meccs-ui` package
4. Click "Package settings" (gear icon)
5. Click "Manage access"
6. Uncheck "Inherit access from source repository" (to prevent repository access)
7. Click "Invite teams or people" (green button)
8. Add customer's GitHub username or email
9. Grant "Read" access
10. Customer receives email notification
11. Customer can now install the package

**If step 8 fails** (unknown collaborator error), first complete Method 2 to add them to the repository, then return to package settings where they will now appear.

**Method 2: Repository Access (Gives access to source code)**
⚠️ **Only use if customers need source code access**

1. Customer contacts you requesting access
2. Go to: `https://github.com/ctesibius/meccs-ui/settings/access`
3. Click "Invite a collaborator"
4. Add customer's GitHub username
5. Grant "Read" access
6. Customer receives email invitation
7. Customer accepts invitation
8. This automatically grants package access too

### 2. Customer Authentication

**Customers need to create `.npmrc` file:**
```bash
# Customer's .npmrc file
@ctesibius:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=CUSTOMER_TOKEN_HERE
```

**Customer token requirements:**
- `read:packages` - Download packages

**Note:** Customers only need the `read:packages` scope - the `repo` scope is NOT required for package-only access.

### 3. Customer Installation

**Customers install with:**
```bash
npm install @ctesibius/meccs-ui
```

**Usage in customer's app:**
```typescript
import { Button, Card } from '@ctesibius/meccs-ui';
import '@ctesibius/meccs-ui/styles';
```

## 🔄 Update Workflow

### 1. Making Updates

```bash
# Make changes to library
# Update version in package.json
npm run build:ui
npm publish --workspace=packages/ui
```

### 2. Notifying Customers

**Send update notification:**
```markdown
## MECCS UI Update v1.0.1

### What's New
- Added new Button variants
- Fixed theme customization bug
- Improved TypeScript types

### How to Update
```bash
npm install @ctesibius/meccs-ui@1.0.1
```

### Breaking Changes
- None in this version
```

### 3. Version Compatibility

**Semantic Versioning:**
- `^1.0.0` - Compatible with 1.x.x
- `~1.0.0` - Compatible with 1.0.x
- `1.0.0` - Exact version

## 🛡️ Security Best Practices

### 1. Token Management

**For You:**
- Use fine-grained tokens with minimal permissions
- Rotate tokens regularly
- Never commit tokens to repository

**For Customers:**
- Provide clear instructions for token creation
- Use organization tokens when possible
- Monitor package access logs

### 2. Access Control

**Repository Settings:**
- Keep repository private
- Use organization packages for better control
- Regularly audit access permissions

**Package Settings:**
- Limit package visibility
- Use organization-level access control
- Monitor download statistics

## 📊 Monitoring and Analytics

### 1. Package Analytics

**GitHub Packages provides:**
- Download statistics
- Version usage
- Access logs

**View analytics:**
1. Go to your GitHub repository
2. Packages → Package name
3. View statistics and insights

### 2. Customer Support

**Common customer issues:**
- Authentication errors
- Import/export problems
- Version conflicts

**Support process:**
1. Verify customer has correct access
2. Check their `.npmrc` configuration
3. Confirm package version compatibility
4. Provide installation examples

## 🚨 Troubleshooting

### Common Publishing Issues

**1. "Can't grant permissions to unknown collaborator" Error**

When trying to grant package access, you may see: `Can't grant permissions to unknown collaborator`

**Solutions:**

**Option A: Add as Repository Collaborator First (Recommended)**
```bash
# This adds them to the repository, which then enables package access
1. Go to: https://github.com/ctesibius/meccs-ui/settings/access
2. Click "Invite a collaborator"
3. Add their GitHub username (must be exact)
4. Grant "Read" access
5. They accept invitation
6. Now go to package settings and they should appear
```

**Option B: Verify Username**
- Double-check the exact GitHub username (case-sensitive)
- Ask customer to send you their profile URL: `https://github.com/USERNAME`
- Try searching for them in the invite field to ensure they exist

**Option C: Add via Email**
- If username doesn't work, try their GitHub account email
- GitHub will send invitation to that email
- They accept to create the link

**Note:** First-time GitHub users may need to create an account before being added.

**2. Authentication Error**
```bash
# Error: 401 Unauthorized
# Solution: Check token permissions and .npmrc
npm config get @ctesibius:registry
npm config get //npm.pkg.github.com/:_authToken
```

**3. Package Already Exists**
```bash
# Error: Package already exists
# Solution: Update version number
npm version patch  # or minor/major
```

**4. Build Errors**
```bash
# Error: Build failed
# Solution: Check TypeScript and dependencies
npm run type-check
npm run build:ui
```

**5. Customer Installation Issues**
```bash
# Customer error: Package not found
# Solution: Verify access permissions
# Check customer's GitHub access to repository
```

### Debug Commands

```bash
# Check package registry
npm config get registry

# Check scoped registry
npm config get @ctesibius:registry

# Verify authentication
npm whoami --registry=https://npm.pkg.github.com

# Check package info
npm view @ctesibius/meccs-ui
```

## 📋 Publishing Checklist

### Before Publishing
- [ ] Update version in `package.json`
- [ ] Build library: `npm run build:ui`
- [ ] Test build output
- [ ] Verify TypeScript types
- [ ] Check CSS generation

### During Publishing
- [ ] Authenticate with GitHub Packages
- [ ] Publish package: `npm publish`
- [ ] Verify publication
- [ ] Test installation

### After Publishing
- [ ] Notify customers of update
- [ ] Update documentation
- [ ] Monitor package analytics
- [ ] Address any customer issues

## 🎯 Next Steps

1. **Set up GitHub Packages** following this guide
2. **Publish your first version** of the library
3. **Grant access to customers** using the methods above
4. **Share [CUSTOMER_SETUP.md](./CUSTOMER_SETUP.md)** with customers
5. **Monitor and maintain** the package

---

**Need help?** Check GitHub Packages documentation or review the troubleshooting section above.

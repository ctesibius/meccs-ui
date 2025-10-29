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
  "name": "@your-org/meccs-ui",
  "version": "1.0.0",
  "publishConfig": {
    "registry": "https://npm.pkg.github.com"
  },
  "repository": {
    "type": "git",
    "url": "https://github.com/your-org/meccs-ui.git",
    "directory": "packages/ui"
  }
}
```

**Replace `your-org` with your GitHub username or organization name.**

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
@your-org:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=YOUR_TOKEN_HERE
```

**Or configure globally:**
```bash
npm config set @your-org:registry https://npm.pkg.github.com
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
npm view @your-org/meccs-ui

# Should show package details and version
```

## 👥 Customer Access Management

### 1. Grant Access to Customers

**Method 1: Repository Access**
1. Go to your GitHub repository
2. Settings → Manage access → Invite a collaborator
3. Add customer's GitHub username
4. Grant "Read" access

**Method 2: Organization Packages**
1. Go to your GitHub organization
2. Settings → Packages → Package name
3. Manage access → Add people/teams
4. Grant "Read" access

### 2. Customer Authentication

**Customers need to create `.npmrc` file:**
```bash
# Customer's .npmrc file
@your-org:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=CUSTOMER_TOKEN_HERE
```

**Customer token requirements:**
- `read:packages` - Download packages
- `repo` - Access private repository (if needed)

### 3. Customer Installation

**Customers install with:**
```bash
npm install @your-org/meccs-ui
```

**Usage in customer's app:**
```typescript
import { Button, Card } from '@your-org/meccs-ui';
import '@your-org/meccs-ui/styles';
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
npm install @your-org/meccs-ui@1.0.1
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

**1. Authentication Error**
```bash
# Error: 401 Unauthorized
# Solution: Check token permissions and .npmrc
npm config get @your-org:registry
npm config get //npm.pkg.github.com/:_authToken
```

**2. Package Already Exists**
```bash
# Error: Package already exists
# Solution: Update version number
npm version patch  # or minor/major
```

**3. Build Errors**
```bash
# Error: Build failed
# Solution: Check TypeScript and dependencies
npm run type-check
npm run build:ui
```

**4. Customer Installation Issues**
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
npm config get @your-org:registry

# Verify authentication
npm whoami --registry=https://npm.pkg.github.com

# Check package info
npm view @your-org/meccs-ui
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

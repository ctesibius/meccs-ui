# Development Workflow

## 🚀 **Proper Development Setup**

### **1. Library Development (packages/ui/)**
```bash
# Work with source files
cd packages/ui/src/
# Edit components, contexts, hooks, etc.
# Build library after changes
npm run build:ui
```

### **2. Demo Development (packages/demo/)**
```bash
# Demo imports from built library
npm run dev
# Visit http://localhost:8080
# See changes after rebuilding library
```

### **3. Development Workflow**
```bash
# 1. Make changes to library
cd packages/ui/src/
# Edit components...

# 2. Build library
npm run build:ui

# 3. Demo automatically uses built library
# Visit http://localhost:8080
```

## 📦 **Customer Usage (Real SaaS Apps)**

### **Installation**
```bash
npm install @your-org/meccs-ui
```

### **Usage**
```typescript
// Import components
import { Button, Card } from '@your-org/meccs-ui';

// Import styles
import '@your-org/meccs-ui/styles';
```

## 🔄 **Why This Approach?**

1. **Library Source**: Has internal imports (`@/lib/utils`, `@/hooks`, etc.)
2. **Demo Context**: Can't resolve library's internal imports
3. **Built Library**: All internal imports are resolved and bundled
4. **Customer Apps**: Use published/built library (same as demo)

## ✅ **Key Benefits**

- **Clean Separation**: Library source vs built library
- **Real-world Testing**: Demo uses same built library as customers
- **No Path Issues**: Built library has all dependencies resolved
- **Production Ready**: Same build process for demo and customers

## 🎯 **When to Build**

- **After Library Changes**: Always build library before testing demo
- **Before Publishing**: Build library for GitHub Packages
- **Customer Apps**: Use published/built library
- **Demo Deployment**: Build demo for deployment

## 🚨 **Important Notes**

- **Demo uses built library**: Not source files
- **Build after changes**: Library changes require rebuild
- **Same as customers**: Demo experience matches customer experience
- **No live reload**: Need to rebuild library for changes

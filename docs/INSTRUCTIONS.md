# MECCS UI - Complete Setup Guide

This guide covers everything you need to know about the MECCS UI monorepo structure, local development, publishing, and customer setup.

## 📁 Project Structure

```
meccs-ui/
├── packages/
│   ├── ui/                          # The library package
│   │   ├── src/
│   │   │   ├── components/ui/       # All UI components
│   │   │   ├── contexts/            # DesignSystemContext
│   │   │   ├── hooks/               # Custom hooks
│   │   │   ├── lib/                 # Utilities
│   │   │   ├── styles/              # CSS files
│   │   │   └── index.ts             # Library exports
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   └── vite.config.ts           # Library build config
│   └── demo/                        # Demo application
│       ├── src/
│       │   ├── pages/               # Preview pages
│       │   ├── components/          # Demo-specific components
│       │   ├── App.tsx
│       │   └── main.tsx
│       ├── public/
│       ├── package.json
│       ├── tsconfig.json
│       └── vite.config.ts           # Demo build config
├── docs/
│   ├── LOCAL_DEVELOPMENT.md         # Local testing instructions
│   ├── PUBLISHING.md                # GitHub Packages publishing guide
│   └── CUSTOMER_SETUP.md            # Customer installation guide
├── package.json                     # Root workspace config
└── README.md                        # Overview and quick links
```

## 🚀 Quick Start

### 1. Install Dependencies

```bash
# Install all workspace dependencies
npm install

# Or install dependencies for specific packages
npm install --workspace=packages/ui
npm install --workspace=packages/demo
```

### 2. Development Commands

```bash
# Run demo app locally
npm run dev

# Build library package
npm run build:ui

# Build demo package
npm run build:demo

# Build both packages
npm run build

# Type check library
npm run type-check
```

### 3. Local Testing

1. **Build the library**: `npm run build:ui`
2. **Run the demo**: `npm run dev`
3. **Test components**: Visit `http://localhost:8080`
4. **Customize themes**: Use the floating config panel
5. **Export CSS**: Use the export page to generate custom CSS

## 📚 Documentation

- **[LOCAL_DEVELOPMENT.md](./LOCAL_DEVELOPMENT.md)** - Detailed local development guide
- **[PUBLISHING.md](./PUBLISHING.md)** - GitHub Packages publishing instructions
- **[CUSTOMER_SETUP.md](./CUSTOMER_SETUP.md)** - Customer installation and usage guide

## 🔧 Workspace Commands

### Root Level Commands
- `npm run dev` - Start demo development server
- `npm run build` - Build both packages
- `npm run build:ui` - Build library package only
- `npm run build:demo` - Build demo package only
- `npm run type-check` - Type check library

### Package-Specific Commands
```bash
# Library package
npm run dev --workspace=packages/ui
npm run build --workspace=packages/ui

# Demo package
npm run dev --workspace=packages/demo
npm run build --workspace=packages/demo
```

## 🎯 Key Features

### Library Package (`@meccs-ui/core`)
- **50+ UI Components**: Button, Card, Input, Dialog, etc.
- **Design System Context**: Runtime theme customization
- **Custom Hooks**: useDesignSystem, useToast, etc.
- **TypeScript Support**: Full type definitions
- **CSS Variables**: Dynamic theming system

### Demo Package (`meccs-ui-demo`)
- **Live Preview**: All components with examples
- **Theme Customization**: Real-time design system editor
- **CSS Export**: Generate custom CSS files
- **Responsive Design**: Mobile and desktop layouts

## 🔄 Development Workflow

1. **Make changes** to library components in `packages/ui/src/`
2. **Test changes** by running the demo app
3. **Build library** when ready: `npm run build:ui`
4. **Publish** to GitHub Packages: See [PUBLISHING.md](./PUBLISHING.md)
5. **Update customers** with new version

## 📦 Publishing Workflow

1. **Version bump**: Update version in `packages/ui/package.json`
2. **Build library**: `npm run build:ui`
3. **Publish**: `npm publish --workspace=packages/ui`
4. **Grant access**: Add customers to GitHub Packages
5. **Notify customers**: Send update instructions

## 🎨 Customization

### For Developers
- Modify components in `packages/ui/src/components/ui/`
- Update design tokens in `packages/ui/src/contexts/DesignSystemContext.tsx`
- Add new components following existing patterns

### For Customers
- Use the demo app to customize themes
- Export CSS from the export page
- Import components and styles in their apps

## 🐛 Troubleshooting

### Common Issues

**Build errors**: Check TypeScript types and imports
```bash
npm run type-check
```

**Demo not loading**: Ensure library is built first
```bash
npm run build:ui
npm run dev
```

**Import errors**: Verify workspace dependencies
```bash
npm install
```

### Getting Help

1. Check the specific documentation files
2. Review the demo app for usage examples
3. Check TypeScript errors with `npm run type-check`
4. Verify all dependencies are installed

## 📋 Next Steps

1. **Read [LOCAL_DEVELOPMENT.md](./LOCAL_DEVELOPMENT.md)** for detailed development setup
2. **Follow [PUBLISHING.md](./PUBLISHING.md)** to publish your library
3. **Share [CUSTOMER_SETUP.md](./CUSTOMER_SETUP.md)** with your customers
4. **Customize** the library for your specific needs
5. **Deploy** the demo app for customer previews

---

**Need help?** Check the specific documentation files or review the demo app examples.

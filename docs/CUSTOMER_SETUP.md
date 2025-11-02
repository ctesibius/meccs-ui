# Customer Setup Guide

This guide helps customers install and use the MECCS UI library in their applications.

## 🎯 Overview

MECCS UI is a comprehensive design system library that provides:
- **50+ UI Components**: Button, Card, Input, Dialog, etc.
- **Design System Context**: Runtime theme customization
- **TypeScript Support**: Full type definitions
- **CSS Variables**: Dynamic theming system

## 🔐 Getting Access

### 1. Request Access

**Contact:** The MECCS UI team to request access to the private package.

**Why?** The package is private and requires explicit approval. You will get a `401 Unauthorized` error if you try to install without access.

**What you get access to:** You'll receive access to download and use the published npm package. The source code repository remains private.

**Required information:**
- Your GitHub username
- Your organization name (if applicable)
- Intended use case
- Contact information

**What happens next?**
1. We'll grant you access to the npm package
2. You'll receive an email from GitHub with the package access notification
3. Then proceed to step 2 below to create your authentication token

### 2. GitHub Authentication

Once access is granted, you'll need to authenticate with GitHub Packages.

**Create a Personal Access Token:**
1. Go to GitHub Settings → Developer settings → Personal access tokens
2. Click "Generate new token (classic)"
3. Select scope:
   - `read:packages` - Download packages
4. Copy the token (you won't see it again!)

## 📦 Installation

### 1. Configure npm Authentication

**Create `.npmrc` file in your project root:**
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

### 2. Install the Package

```bash
# Install MECCS UI
npm install @ctesibius/meccs-ui

# Or with yarn
yarn add @ctesibius/meccs-ui

# Or with pnpm
pnpm add @ctesibius/meccs-ui
```

### 3. Verify Installation

```bash
# Check installed package
npm list @ctesibius/meccs-ui

# Should show version and dependencies
```

## 🚀 Basic Usage

### 1. Import Components

```typescript
// Import individual components
import { Button, Card, Input } from '@ctesibius/meccs-ui';

// Import styles
import '@ctesibius/meccs-ui/styles';
```

### 2. Basic Example

```typescript
import React from 'react';
import { Button, Card, Input } from '@ctesibius/meccs-ui';
import '@ctesibius/meccs-ui/styles';

function App() {
  return (
    <div className="container mx-auto p-4">
      <Card className="p-6">
        <h1 className="text-2xl font-bold mb-4">Welcome to MECCS UI</h1>
        <Input placeholder="Enter your name" className="mb-4" />
        <Button>Get Started</Button>
      </Card>
    </div>
  );
}

export default App;
```

### 3. With Design System Context

```typescript
import React from 'react';
import { 
  Button, 
  Card, 
  DesignSystemProvider,
  useDesignSystem 
} from '@ctesibius/meccs-ui';
import '@ctesibius/meccs-ui/styles';

function MyComponent() {
  const { tokens, updateToken } = useDesignSystem();
  
  const handleColorChange = () => {
    updateToken('primaryHue', 200); // Change primary color
  };

  return (
    <Card className="p-6">
      <Button onClick={handleColorChange}>
        Change Theme Color
      </Button>
    </Card>
  );
}

function App() {
  return (
    <DesignSystemProvider>
      <MyComponent />
    </DesignSystemProvider>
  );
}

export default App;
```

## 🎨 Theme Customization

### 1. Using Design System Context

```typescript
import { DesignSystemProvider, useDesignSystem } from '@ctesibius/meccs-ui';

function ThemeCustomizer() {
  const { tokens, updateToken } = useDesignSystem();
  
  return (
    <div>
      <label>Primary Color Hue: {tokens.primaryHue}</label>
      <input
        type="range"
        min="0"
        max="360"
        value={tokens.primaryHue}
        onChange={(e) => updateToken('primaryHue', Number(e.target.value))}
      />
    </div>
  );
}
```

### 2. CSS Custom Properties

```css
/* Override CSS variables */
:root {
  --primary: 200 83% 58%; /* Custom primary color */
  --radius: 0.75rem; /* Custom border radius */
}
```

### 3. Dark Mode Support

```typescript
import { ThemeProvider } from 'next-themes';
import { DesignSystemProvider } from '@ctesibius/meccs-ui';

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <DesignSystemProvider>
        {/* Your app components */}
      </DesignSystemProvider>
    </ThemeProvider>
  );
}
```

## 📚 Component Examples

### 1. Form Components

```typescript
import { 
  Input, 
  Label, 
  Button, 
  Card,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@ctesibius/meccs-ui';

function ContactForm() {
  return (
    <Card className="p-6">
      <div className="space-y-4">
        <div>
          <Label htmlFor="name">Name</Label>
          <Input id="name" placeholder="Enter your name" />
        </div>
        
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="Enter your email" />
        </div>
        
        <div>
          <Label htmlFor="country">Country</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select country" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="us">United States</SelectItem>
              <SelectItem value="ca">Canada</SelectItem>
              <SelectItem value="uk">United Kingdom</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <Button className="w-full">Submit</Button>
      </div>
    </Card>
  );
}
```

### 2. Data Display

```typescript
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Badge,
  Avatar,
  AvatarFallback,
  AvatarImage
} from '@ctesibius/meccs-ui';

function UserTable({ users }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>User</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Role</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {users.map((user) => (
          <TableRow key={user.id}>
            <TableCell>
              <div className="flex items-center gap-2">
                <Avatar>
                  <AvatarImage src={user.avatar} />
                  <AvatarFallback>{user.name[0]}</AvatarFallback>
                </Avatar>
                {user.name}
              </div>
            </TableCell>
            <TableCell>
              <Badge variant={user.status === 'active' ? 'default' : 'secondary'}>
                {user.status}
              </Badge>
            </TableCell>
            <TableCell>{user.role}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
```

### 3. Interactive Components

```typescript
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Button,
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger
} from '@ctesibius/meccs-ui';

function InteractiveExample() {
  return (
    <div className="space-x-2">
      <Dialog>
        <DialogTrigger asChild>
          <Button>Open Dialog</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Dialog Title</DialogTitle>
            <DialogDescription>
              This is a dialog description.
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
      
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button variant="destructive">Delete Item</Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
```

## 🔧 Advanced Usage

### 1. Custom Hooks

```typescript
import { useDesignSystem, useToast } from '@ctesibius/meccs-ui';

function CustomComponent() {
  const { tokens, generateColorScheme } = useDesignSystem();
  const { toast } = useToast();
  
  const handleRandomTheme = () => {
    const randomHue = Math.floor(Math.random() * 360);
    generateColorScheme(randomHue);
    toast({
      title: "Theme Updated",
      description: `Applied random color: ${randomHue}°`,
    });
  };
  
  return (
    <Button onClick={handleRandomTheme}>
      Random Theme
    </Button>
  );
}
```

### 2. TypeScript Integration

```typescript
import { ButtonProps, CardProps } from '@ctesibius/meccs-ui';

interface CustomButtonProps extends ButtonProps {
  customProp?: string;
}

function CustomButton({ customProp, ...props }: CustomButtonProps) {
  return (
    <Button {...props}>
      {customProp && <span>{customProp}</span>}
      {props.children}
    </Button>
  );
}
```

### 3. Styling with Tailwind

```typescript
import { Button } from '@ctesibius/meccs-ui';

function StyledComponent() {
  return (
    <div className="space-y-4">
      <Button className="w-full bg-gradient-to-r from-blue-500 to-purple-600">
        Gradient Button
      </Button>
      
      <Button 
        variant="outline" 
        className="border-2 border-dashed border-primary"
      >
        Dashed Border
      </Button>
    </div>
  );
}
```

## 🐛 Troubleshooting

### Common Issues

**1. Authentication Error**
```bash
# Error: 401 Unauthorized
# Solution: Check your .npmrc file
cat .npmrc
# Should contain:
# @ctesibius:registry=https://npm.pkg.github.com
# //npm.pkg.github.com/:_authToken=YOUR_TOKEN
```

**2. Package Not Found**
```bash
# Error: Package not found
# Solution: Verify access permissions
# Contact MECCS UI team to check access
```

**3. Import Errors**
```typescript
// Error: Module not found
// Solution: Check import syntax
import { Button } from '@ctesibius/meccs-ui'; // Correct
import Button from '@ctesibius/meccs-ui'; // Incorrect
```

**4. Styles Not Loading**
```typescript
// Error: Styles not applied
// Solution: Import styles
import '@ctesibius/meccs-ui/styles'; // Required!
```

**5. TypeScript Errors**
```typescript
// Error: Type definitions not found
// Solution: Ensure package is properly installed
npm install @ctesibius/meccs-ui
# Check node_modules/@ctesibius/meccs-ui/dist/index.d.ts exists
```

### Debug Commands

```bash
# Check package installation
npm list @ctesibius/meccs-ui

# Check registry configuration
npm config get @ctesibius:registry

# Verify authentication
npm whoami --registry=https://npm.pkg.github.com

# Check package info
npm view @ctesibius/meccs-ui
```

## 📋 Getting Help

### 1. Documentation
- Review component examples above
- Check the demo app for usage patterns
- Refer to TypeScript definitions

### 2. Support Channels
- Contact the MECCS UI team
- Check GitHub issues (if repository is accessible)
- Review troubleshooting section above

### 3. Common Solutions
- Ensure proper authentication setup
- Verify package installation
- Check import syntax
- Import required styles

## 🎯 Next Steps

1. **Install the package** following the installation steps
2. **Try the basic examples** to get familiar with components
3. **Explore theme customization** using the design system context
4. **Build your application** using the provided components
5. **Contact support** if you need help or have questions

---

**Need help?** Contact the MECCS UI team or review the troubleshooting section above.

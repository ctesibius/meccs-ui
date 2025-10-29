# MECCS UI Design System

A comprehensive, customizable design system for SaaS applications built with React, TypeScript, and Tailwind CSS.

## 🚀 Quick Start

### Installation

```bash
npm install meccs-ui
# or
yarn add meccs-ui
```

### Basic Usage

```tsx
import React from 'react';
import 'meccs-ui/dist/index.css';
import { Button, Card, Input } from 'meccs-ui';

function App() {
  return (
    <div className="container mx-auto p-4">
      <Card className="p-6">
        <h1 className="text-2xl font-bold mb-4">Welcome to MECCS UI</h1>
        <Input placeholder="Enter your name" className="mb-4" />
        <Button className="btn-primary">Get Started</Button>
      </Card>
    </div>
  );
}

export default App;
```

## 🎨 Design System Features

### Color System
- **Dynamic Color Generation**: Automatically generates complementary colors
- **Theme Support**: Light and dark theme variants
- **Smart Design Rules**: Colors adapt based on hue selection
- **Accessibility**: WCAG compliant color combinations

### Components
- **Button Variants**: Primary, secondary, outline, ghost, destructive
- **Form Elements**: Input, textarea, select, checkbox, radio
- **Layout Components**: Card, container, section, grid
- **Navigation**: Navbar, sidebar, breadcrumbs
- **Feedback**: Alert, toast, modal, tooltip

### Customization
- **CSS Variables**: Easy theme customization
- **Tailwind Integration**: Works seamlessly with Tailwind CSS
- **TypeScript Support**: Full type definitions included
- **Responsive Design**: Mobile-first approach

## 🛠️ Customization

### CSS Variables

The design system uses CSS custom properties for easy customization:

```css
:root {
  /* Primary Colors */
  --primary: 262 83% 58%;
  --primary-foreground: 0 0% 98%;
  
  /* Accent Colors */
  --accent: 292 85% 65%;
  --accent-foreground: 0 0% 98%;
  
  /* Background Colors */
  --background-light: 0 0% 100%;
  --background-dark: 262 20% 8%;
  --background: var(--background-light);
  
  /* Border Radius */
  --radius: 8px;
}
```

### Theme Switching

```tsx
import { ThemeProvider } from 'meccs-ui';

function App() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="meccs-ui-theme">
      <YourApp />
    </ThemeProvider>
  );
}
```

## 📦 Package Structure

```
meccs-ui/
├── dist/
│   ├── index.css          # Main CSS file
│   ├── components/        # Component styles
│   └── utilities/        # Utility classes
├── src/
│   ├── components/        # React components
│   ├── hooks/            # Custom hooks
│   ├── utils/            # Utility functions
│   └── types/            # TypeScript definitions
└── package.json
```

## 🎯 Components

### Button

```tsx
import { Button } from 'meccs-ui';

// Variants
<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="destructive">Destructive</Button>

// Sizes
<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>
```

### Card

```tsx
import { Card, CardHeader, CardContent, CardFooter } from 'meccs-ui';

<Card>
  <CardHeader>
    <h3>Card Title</h3>
  </CardHeader>
  <CardContent>
    <p>Card content goes here</p>
  </CardContent>
  <CardFooter>
    <Button>Action</Button>
  </CardFooter>
</Card>
```

### Form Elements

```tsx
import { Input, Textarea, Select, Checkbox, Radio } from 'meccs-ui';

<Input placeholder="Enter text" />
<Textarea placeholder="Enter message" />
<Select>
  <option>Option 1</option>
  <option>Option 2</option>
</Select>
<Checkbox label="Check me" />
<Radio name="group" label="Radio option" />
```

## 🎨 Utility Classes

### Layout

```css
.container          /* Responsive container */
.section           /* Section spacing */
.dashboard-card    /* Dashboard card styling */
.metric-card       /* Metric display card */
```

### Buttons

```css
.btn-primary       /* Primary button */
.btn-secondary     /* Secondary button */
.btn-outline       /* Outline button */
.btn-ghost         /* Ghost button */
.btn-destructive   /* Destructive button */
```

### Effects

```css
.glass-effect      /* Glass morphism effect */
.text-gradient     /* Gradient text */
.shadow-glow       /* Glowing shadow */
.animate-fade-in   /* Fade in animation */
.animate-slide-up  /* Slide up animation */
```

## 🌙 Dark Mode

The design system includes comprehensive dark mode support:

```tsx
import { useTheme } from 'meccs-ui';

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  
  return (
    <Button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
      {theme === 'light' ? 'Dark' : 'Light'} Mode
    </Button>
  );
}
```

## 📱 Responsive Design

All components are built with mobile-first responsive design:

```css
/* Mobile-first breakpoints */
sm: 640px   /* Small devices */
md: 768px   /* Medium devices */
lg: 1024px  /* Large devices */
xl: 1280px  /* Extra large devices */
2xl: 1536px /* 2X large devices */
```

## ♿ Accessibility

- **WCAG 2.1 AA Compliant**: Meets accessibility standards
- **Keyboard Navigation**: Full keyboard support
- **Screen Reader Support**: Proper ARIA labels and roles
- **High Contrast Mode**: Supports system preferences
- **Reduced Motion**: Respects user preferences

## 🚀 Performance

- **Tree Shaking**: Only import what you use
- **CSS Optimization**: Minimal CSS footprint
- **TypeScript**: Compile-time type checking
- **Modern CSS**: Uses CSS custom properties and modern features

## 📚 Examples

### Dashboard Layout

```tsx
import { Card, Button, Input } from 'meccs-ui';

function Dashboard() {
  return (
    <div className="container mx-auto p-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="metric-card">
          <div className="metric-value">1,234</div>
          <div className="metric-label">Total Users</div>
          <div className="metric-change positive">+12%</div>
        </Card>
        
        <Card className="metric-card">
          <div className="metric-value">$5,678</div>
          <div className="metric-label">Revenue</div>
          <div className="metric-change positive">+8%</div>
        </Card>
        
        <Card className="metric-card">
          <div className="metric-value">89%</div>
          <div className="metric-label">Satisfaction</div>
          <div className="metric-change negative">-2%</div>
        </Card>
      </div>
    </div>
  );
}
```

### Form Layout

```tsx
import { Card, Input, Button, Label } from 'meccs-ui';

function ContactForm() {
  return (
    <Card className="p-6 max-w-md mx-auto">
      <h2 className="text-xl font-semibold mb-4">Contact Us</h2>
      <form className="space-y-4">
        <div className="form-group">
          <Label htmlFor="name">Name</Label>
          <Input id="name" placeholder="Your name" />
        </div>
        
        <div className="form-group">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="your@email.com" />
        </div>
        
        <div className="form-group">
          <Label htmlFor="message">Message</Label>
          <Textarea id="message" placeholder="Your message" />
        </div>
        
        <Button className="btn-primary w-full">Send Message</Button>
      </form>
    </Card>
  );
}
```

## 🔧 Development

### Building from Source

```bash
git clone https://github.com/your-org/meccs-ui.git
cd meccs-ui
npm install
npm run build
```

### Running Tests

```bash
npm test
npm run test:watch
```

### Storybook

```bash
npm run storybook
```

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details.

## 🤝 Contributing

Contributions are welcome! Please read our [Contributing Guide](CONTRIBUTING.md) for details.

## 📞 Support

- **Documentation**: [docs.meccs-ui.com](https://docs.meccs-ui.com)
- **Issues**: [GitHub Issues](https://github.com/your-org/meccs-ui/issues)
- **Discussions**: [GitHub Discussions](https://github.com/your-org/meccs-ui/discussions)

## 🙏 Acknowledgments

- Built with [React](https://reactjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Icons by [Lucide React](https://lucide.dev/)
- Inspired by [shadcn/ui](https://ui.shadcn.com/)
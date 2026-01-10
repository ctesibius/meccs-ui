---
name: MECCS Next.js App with 3-Column Layout
overview: Create a new Next.js app called MECCS at /Users/bnguyen/Desktop/Github/MECCS using @nqlib/nqui library with the 3-column dashboard layout. Include a mockdata system with a utility to switch between mock data and real API calls, structured for CRM-style data (users, contacts, deals).
todos:
  - id: init-nextjs
    content: Initialize Next.js 15+ project with TypeScript at /Users/bnguyen/Desktop/Github/MECCS
    status: completed
  - id: install-deps
    content: "Install dependencies: @nqlib/nqui, next-themes, tailwindcss@^4.1.0, and configure package.json"
    status: completed
  - id: setup-tailwind
    content: Configure Tailwind CSS v4 with @import syntax and import @nqlib/nqui/styles in globals.css
    status: completed
  - id: create-data-layer
    content: Create lib/data-fetcher.ts utility and mockdata folder structure with index.ts, users.ts, contacts.ts, deals.ts
    status: completed
  - id: adapt-layout
    content: Create components/layout/app-layout.tsx and app-sidebar.tsx adapted from nqui for Next.js
    status: pending
  - id: create-pages
    content: "Create dashboard route group with pages: dashboard, users, contacts, deals, settings"
    status: pending
  - id: setup-theme
    content: Configure next-themes in root layout.tsx with ThemeProvider
    status: pending
  - id: add-components
    content: Create nav-user.tsx, theme-toggle.tsx, and copy/adapt UI components from nqui
    status: pending
  - id: configure-ts
    content: Set up TypeScript config with path aliases and create types/index.ts for shared types
    status: pending
  - id: create-api-routes
    content: Create Next.js API routes structure for users, contacts, deals (optional, for real data)
    status: pending
---

# MECCS Next.js App Setup Plan

## Project Structure

```
MECCS/
├── app/
│   ├── layout.tsx              # Root layout with ThemeProvider
│   ├── page.tsx                # Home/dashboard page
│   ├── globals.css             # Tailwind + nqui styles
│   ├── (dashboard)/            # Dashboard route group
│   │   ├── layout.tsx          # AppLayout wrapper
│   │   ├── page.tsx            # Dashboard home
│   │   ├── users/
│   │   │   └── page.tsx        # Users page
│   │   ├── contacts/
│   │   │   └── page.tsx        # Contacts page
│   │   ├── deals/
│   │   │   └── page.tsx        # Deals page
│   │   └── settings/
│   │       └── page.tsx        # Settings page
│   └── api/                    # Next.js API routes
│       └── [resource]/
│           └── route.ts        # Dynamic API routes
├── components/
│   ├── layout/
│   │   ├── app-layout.tsx      # Main 3-column layout (adapted from nqui)
│   │   └── app-sidebar.tsx     # 3-column sidebar (adapted from nqui)
│   ├── ui/                     # UI components (from @nqlib/nqui or local)
│   ├── nav-user.tsx            # User nav component
│   └── theme-toggle.tsx        # Theme toggle component
├── lib/
│   ├── data-fetcher.ts         # Utility to switch mock/real API
│   └── utils.ts                # cn() utility
├── mockdata/
│   ├── index.ts                # Central export for all mock data
│   ├── users.ts                # Mock users data
│   ├── contacts.ts             # Mock contacts data
│   └── deals.ts                # Mock deals data
├── hooks/
│   └── use-mobile.tsx          # Mobile detection hook
├── types/
│   └── index.ts                # Shared TypeScript types
├── package.json
├── tsconfig.json
├── next.config.ts
└── tailwind.config.ts
```

## Implementation Steps

### 1. Initialize Next.js Project

- Create Next.js 15+ app with TypeScript
- Install dependencies: `@nqlib/nqui`, `next-themes`, `tailwindcss@^4.1.0`
- Configure Tailwind CSS v4 with `@import` syntax

### 2. Setup nqui Library

- Import `@nqlib/nqui/styles` in `app/globals.css`
- Configure `next-themes` in root layout
- Set up path aliases (`@/` → root)

### 3. Create Data Layer Architecture

**lib/data-fetcher.ts** - Central data fetching utility:

```typescript
type DataMode = 'mock' | 'api' | 'auto'

// Environment-based mode detection
// Single source of truth for switching between mock and real data
// Supports: GET, POST, PUT, DELETE operations
```

**mockdata/index.ts** - Central export:

```typescript
// Export all mock data from single entry point
// Easy to switch to real API by changing data-fetcher mode
export * from './users'
export * from './contacts'
export * from './deals'
```

### 4. Adapt 3-Column Layout Components

**components/layout/app-sidebar.tsx**:

- Convert from React Router to Next.js (`usePathname`, `Link` from `next/link`)
- Keep nested Sidebar structure (icon sidebar + contextual sidebar)
- Adapt navigation for CRM routes (Users, Contacts, Deals, Settings)
- Use mockdata for sidebar content (e.g., recent contacts in contextual sidebar)

**components/layout/app-layout.tsx**:

- Replace `<Outlet />` with `{children}` prop
- Convert breadcrumbs to Next.js routing
- Keep SidebarProvider wrapper
- Add DebugPanel for development

### 5. Create CRM Pages

**app/(dashboard)/users/page.tsx**:

- Users list/table
- Uses `data-fetcher` to get users (mock or API)
- Responsive layout

**app/(dashboard)/contacts/page.tsx**:

- Contacts management
- Uses `data-fetcher` for contacts data

**app/(dashboard)/deals/page.tsx**:

- Deals pipeline view
- Uses `data-fetcher` for deals data

**app/(dashboard)/settings/page.tsx**:

- Settings page
- Data mode toggle (mock/api/auto)

### 6. Mock Data Structure

**mockdata/users.ts**:

```typescript
export interface User {
  id: string
  name: string
  email: string
  role: string
  avatar?: string
}

export const mockUsers: User[] = [...]
```

**mockdata/contacts.ts** & **mockdata/deals.ts**:

- Similar structure with CRM-appropriate fields
- Realistic sample data

### 7. API Routes (Optional for Real Data)

**app/api/users/route.ts**:

- GET handler for users
- Can be disabled when using mock data

### 8. Configuration Files

**next.config.ts**:

- Webpack config (if using local nqui via link)
- Path aliases

**tailwind.config.ts**:

- Tailwind v4 configuration
- Content paths

**tsconfig.json**:

- Path aliases: `@/*` → `./*`
- Strict TypeScript settings

## Key Features

1. **Single Source of Truth for Data**: `lib/data-fetcher.ts` controls all data fetching
2. **Easy Mode Switching**: Environment variable or UI toggle to switch between mock/api
3. **3-Column Layout**: Icon sidebar + contextual sidebar + main content
4. **Type Safety**: Full TypeScript with shared types
5. **Theme Support**: Dark/light mode via next-themes
6. **Responsive**: Mobile-friendly with collapsible sidebars

## Environment Variables

```env
# .env.local
NEXT_PUBLIC_DATA_MODE=mock|api|auto
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

## Dependencies to Install

```json
{
  "@nqlib/nqui": "latest",
  "next": "^15.0.0",
  "next-themes": "^0.4.6",
  "react": "^19.0.0",
  "react-dom": "^19.0.0",
  "tailwindcss": "^4.1.0",
  "typescript": "^5.9.0"
}
```

## Files to Copy/Adapt from nqui

1. `components/ui/sidebar.tsx` - Sidebar primitives (or use from @nqlib/nqui)
2. `components/nav-user.tsx` - User navigation
3. `components/theme-toggle.tsx` - Theme switcher
4. `hooks/use-mobile.tsx` - Mobile detection
5. `lib/utils.ts` - cn() utility
6. `components/custom/nqui-logo.tsx` - Logo (or create MECCS logo)

## Next Steps After Setup

1. Customize mock data with real CRM data structure
2. Implement real API endpoints when ready
3. Add authentication if needed
4. Customize sidebar navigation items
5. Add more pages as needed
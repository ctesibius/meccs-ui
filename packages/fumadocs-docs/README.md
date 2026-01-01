# Fumadocs Documentation

Documentation site for meccs-ui built with Fumadocs and Next.js.

## Getting Started

### Install Dependencies

From the root of the monorepo:

```bash
pnpm install
```

Or from this directory:

```bash
pnpm install
```

### Run Development Server

From the root:

```bash
pnpm dev:fumadocs
```

Or from this directory:

```bash
pnpm dev
```

The documentation will be available at `http://localhost:3000/docs`.

## Project Structure

```
fumadocs-docs/
├── app/                    # Next.js app directory
│   ├── docs/              # Documentation routes
│   ├── api/               # API routes (search)
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── content/               # MDX content files
│   └── docs/             # Documentation pages
├── lib/                  # Utility functions
│   ├── source.ts        # Fumadocs source loader
│   └── layout.shared.tsx # Shared layout options
└── source.config.ts      # Fumadocs MDX configuration
```

## Adding Content

Add new documentation pages by creating `.mdx` files in the `content/docs` directory.

Example:

```mdx
---
title: My Page
description: Page description
---

# My Page

Content goes here...
```

## Building

```bash
pnpm build
```

## Next Steps

Once the basic setup is working, we can integrate meccs-ui components into the documentation.


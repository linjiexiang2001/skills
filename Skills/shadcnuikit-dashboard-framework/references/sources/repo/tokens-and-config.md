# 开源仓库核心配置与 Token 体系

来源仓库：`https://github.com/bundui/shadcn-ui-kit`（本地浅克隆快照）

## `README.md`

```md
<a id="readme-top"></a>

<br />
<div align="center">
  <a href="https://shadcnuikit.com">
    <img src="docs/logo.png" alt="Shadcn UI Kit logo" width="80" height="80">
  </a>

  <h3 align="center">Shadcn UI Kit</h3>

  <p align="center">
    Free shadcn/ui components, blocks, examples and an admin dashboard template for React, Next.js and Tailwind CSS.
    <br />
    <br />
    <a href="https://shadcnuikit.com/">Website</a>
    &nbsp;&bull;&nbsp;
    <a href="https://shadcnuikit.com/admin-dashboard">Admin Dashboards</a>
    &nbsp;&bull;&nbsp;
    <a href="https://shadcnuikit.com/components">Components</a>
    &nbsp;&bull;&nbsp;
    <a href="https://shadcnuikit.com/blocks">Blocks</a>
    &nbsp;&bull;&nbsp;
    <a href="https://shadcnuikit.com/examples">Examples</a>
    &nbsp;&bull;&nbsp;
    <a href="https://shadcnuikit.com/illustrations">Illustrations</a>
    &nbsp;&bull;&nbsp;
    <a href="https://shadcnuikit.com/templates">Templates</a>
    &nbsp;&bull;&nbsp;
    <a href="https://shadcnuikit.com/pricing">Pricing</a>
  </p>
  <br />
</div>

## Table of Contents

- [About Shadcn UI Kit](#-about-shadcn-ui-kit)
- [What is included in the free edition](#-what-is-included-in-the-free-edition)
- [Screenshots](#-screenshots)
- [Examples and illustrations](#-examples-and-illustrations)
- [Tech stack](#-tech-stack)
- [Getting started](#-getting-started)
- [Install components with the shadcn CLI](#-install-components-with-the-shadcn-cli)
- [Project structure](#-project-structure)
- [Free vs Pro](#-free-vs-pro)
- [FAQ](#-faq)
- [Contact](#%EF%B8%8F-contact)
- [License](#-license)

## 💎 About Shadcn UI Kit

[Shadcn UI Kit](https://shadcnuikit.com) is a collection of admin dashboards, website templates, UI blocks, components and real-world examples built on top of [shadcn/ui](https://ui.shadcn.com), Tailwind CSS and React. It is made for developers and teams who want to ship production-ready interfaces without rebuilding the same tables, forms, charts and landing page sections for every project.

The full kit includes 16 admin dashboards, 17 complete web applications, 40+ extra pages, 1100+ components, blocks and examples, animated illustrations, premium website templates, a Theme Generator, a Page Builder and an MCP server for AI code editors. Every component supports both **Radix UI** and **Base UI** primitives, so it fits into any shadcn/ui project, whichever primitive library you use.

This repository is the **free and open source edition** of Shadcn UI Kit. It contains the free components, blocks and examples from the kit, a free admin dashboard template and the full source code of the browsing site, so you can run everything locally, read the code and copy what you need into your own project.

## 🎁 What is included in the free edition

- **527 free shadcn/ui components** in 49 categories: Accordion, Alert, Alert Dialog, Attachment, Autocomplete, Avatar, Badge, Breadcrumb, Button, Button Group, Calendar, Card, Carousel, Checkbox, Combobox, Command, Data Table, Drawer, Dropdown Menu, Empty State, Field, File Upload, Input, Item, Navigation Menu, Pagination, Popover, Progress, Radio Group, Select, Sheet, Skeleton, Slider, Sonner Toast, Switch, Table, Tabs, Textarea, Toggle, Tooltip and more.
- **Free UI blocks** for marketing sites and dashboards: hero sections, newsletter sections, how it works sections, FAQ sections, sign in forms, stat cards, modal dialogs, data tables and a todo app.
- **Real-world examples** such as review cards and date picker use cases, browsable at `/examples`.
- **A free admin dashboard template** at `/admin` with its own sidebar layout, a dashboard page with stat cards, an interactive area chart and a sortable data table, a users page, a settings page with a validated profile form, login and register pages, and 404 and 500 error pages.
- **A shadcn registry** for every free item, so you can install any block or component into your project with a single command.
- **Live previews** with responsive viewport switching (desktop, tablet, mobile), a dark mode toggle per preview and a "Get the Code" dialog with the full source of every item.

No database, authentication, payment provider or environment variables are required. Clone the repository, install the dependencies and run it.

## 📸 Screenshots

### Shadcn UI Kit homepage

<a href="https://shadcnuikit.com">
  <img src="docs/screenshots/shadcn-ui-kit-homepage.png" alt="Shadcn UI Kit homepage with admin dashboards, website templates, components, blocks and examples for shadcn/ui, Tailwind CSS and React" width="100%">
</a>

The Shadcn UI Kit homepage introduces the kit: production-ready admin dashboards, website templates, shadcn/ui components, UI blocks and real-world examples that support both Radix UI and Base UI. Below the hero you can see the admin dashboard preview with 73+ pages and the library of 1100+ components, blocks and examples, rated 4.9 by more than 2,000 premium customers.

### shadcn/ui blocks and components library

<a href="https://shadcnuikit.com/blocks">
  <img src="docs/screenshots/shadcn-ui-blocks-and-components.png" alt="Library of production-ready shadcn/ui blocks and components: hero sections, call to action, changelog page, pricing tables, feature sections, testimonials, team sections and integrations" width="100%">
</a>

The blocks and components library groups hundreds of production-ready shadcn/ui blocks by use case: hero sections, call to action sections, changelog pages, pricing tables, feature sections, testimonials, team sections, integrations and more. Each block can be previewed live, copied as code or installed through the shadcn registry. The library is split into marketing, eCommerce and dashboard blocks, free components and curated real-world examples.

### Shadcn admin dashboard templates

<a href="https://shadcnuikit.com/admin-dashboard">
  <img src="docs/screenshots/shadcn-admin-dashboard-templates.png" alt="Shadcn admin dashboard templates built with Next.js: classic, e-commerce, sales, CRM, project management and file manager dashboards" width="100%">
</a>

Shadcn UI Kit includes 16 production-ready admin dashboard templates (classic, e-commerce, sales, CRM, finance, payment, project management, file manager, crypto, analytics, hospital, hotel, HR, real estate and more), 17 fully built web applications such as kanban, todo list, calendar and file manager, and 40+ subpages like error pages and widgets. Every dashboard is built with Next.js, React, Tailwind CSS and shadcn/ui, with tables, menus, forms and charts ready to use.

### Theme Generator for shadcn/ui

<a href="https://shadcnuikit.com/theme-generator">
  <img src="docs/screenshots/shadcn-theme-generator.png" alt="Shadcn UI Kit Theme Generator: create shadcn/ui themes with Tailwind CSS v4 color variables, light and dark mode and a live CRM dashboard preview" width="100%">
</a>

The Theme Generator lets you design a shadcn/ui theme visually and preview it on a real CRM dashboard while you edit. Pick a preset, adjust the primary, secondary, card, popover, muted, accent and destructive colors for light and dark mode, change typography and spacing, and copy the generated Tailwind CSS v4 variables into your `globals.css`.

### Page Builder for shadcn/ui blocks

<a href="https://shadcnuikit.com/page-builder">
  <img src="docs/screenshots/shadcn-page-builder.png" alt="Shadcn UI Kit Page Builder: build multi-page websites from 519 shadcn/ui blocks, edit content on the canvas and export Next.js code" width="100%">
</a>

The Page Builder turns shadcn/ui blocks into complete websites. Pick from 519 blocks, arrange them into pages, edit headings, text, images and links directly on the canvas, check the result on desktop, tablet and mobile, and export a clean Next.js project or add the pages to your app with the shadcn CLI.

## 🧩 Examples and illustrations

### Real-world shadcn/ui examples

[Shadcn UI examples](https://shadcnuikit.com/examples) are complete, real-world UI patterns built from shadcn/ui components, ready to drop into a product. Instead of isolated primitives you get finished pieces of interface: blog cards, chat bubbles, payment method cards, product cards and product lists, social media posts, review cards, stat cards, task cards and welcome cards, ecommerce, line and project management charts, date picker use cases, user dropdown menus, authentication forms, switch cards and theme switchers. Every example has a live preview, a responsive viewport switcher and its full source code, and can be installed with the shadcn CLI.

The free edition includes the review card examples and the date picker use cases. The full collection of 70 examples is available on [shadcnuikit.com/examples](https://shadcnuikit.com/examples).

### Animated illustrations for shadcn/ui

[Shadcn UI Kit illustrations](https://shadcnuikit.com/illustrations) are animated React illustrations and motion components built with Tailwind CSS and Motion. They follow your shadcn/ui theme colors automatically, so they match light mode, dark mode and any custom theme without editing a single SVG. Use them in hero sections, feature sections, empty states, onboarding screens and product tours to explain a feature visually instead of with a static screenshot. Each illustration is a regular React component that you can install through the registry and customize like the rest of your code.

The illustrations are part of [Shadcn UI Kit Pro](https://shadcnuikit.com/pricing).

> The Theme Generator, Page Builder, illustrations, premium blocks, admin dashboards and templates are part of [Shadcn UI Kit Pro](https://shadcnuikit.com/pricing). This repository contains the free edition.

## 🧰 Tech stack

- [Next.js 16](https://nextjs.org) with the App Router
- [React 19](https://react.dev)
- [Tailwind CSS v4](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com) with [Radix UI](https://www.radix-ui.com) and [Base UI](https://base-ui.com) primitives
- [TypeScript](https://www.typescriptlang.org)
- [TanStack Table](https://tanstack.com/table), [Recharts](https://recharts.org), [React Hook Form](https://react-hook-form.com), [Zod](https://zod.dev) and [dnd kit](https://dndkit.com)
- [Lucide](https://lucide.dev) and [Tabler](https://tabler.io/icons) icons

## 🚀 Getting started

Requirements: Node.js 20 or later and [pnpm](https://pnpm.io).

```bash
git clone https://github.com/bundui/shadcn-ui-kit.git
cd shadcn-ui-kit
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to browse the components, blocks and examples, and [http://localhost:3000/admin](http://localhost:3000/admin) to see the free admin dashboard.

Other scripts:

| Command               | Description                                         |
| --------------------- | --------------------------------------------------- |
| `pnpm dev`            | Start the development server                        |
| `pnpm build`          | Create a production build                           |
| `pnpm start`          | Run the production build                            |
| `pnpm registry:build` | Regenerate the registry files in `public/r`         |

## 📦 Install components with the shadcn CLI

Every free component, block and example is published in the Shadcn UI Kit registry. Add the registry to your `components.json`:

```json
{
  "registries": {
    "@shadcnuikit": "https://shadcnuikit.com/r/{name}.json"
  }
}
```

Then install any item by its name:

```bash
npx shadcn@latest add @shadcnuikit/hero1
```

The exact install command for each item is shown in its "Get the Code" dialog, for npm, pnpm, yarn and bun.

## 🗂️ Project structure

```
app/
  (landing)/        site pages: home, components, blocks, examples, templates
  admin/            free admin dashboard with its own layout
    (dashboard)/    dashboard, users and settings pages
    (guest)/        login, register, 404 and 500 pages
  demo/             isolated preview page used by the live previews
components/
  admin/            admin dashboard components (sidebar, header, charts, tables)
  sections/         homepage sections
  ui/               shadcn/ui primitives
contents/           source code of every component, block and example
docs/screenshots/   images used in this README
public/r/           generated shadcn registry files
registry.json       registry index of every free item
```

To add a new item, create it in `contents`, add it to the matching category file in `app/(landing)` and to `registry.json`, then run `pnpm registry:build`.

## ⚖️ Free vs Pro

| Free edition (this repository)          | [Shadcn UI Kit Pro](https://shadcnuikit.com/pricing)      |
| --------------------------------------- | --------------------------------------------------------- |
| 1 admin dashboard template              | ✔ 16 admin dashboards                                     |
| 7 dashboard pages                       | ✔ 17 web apps and 40+ extra pages                         |
| 527 components                          | ✔ 1100+ components, blocks and examples                   |
| 16 blocks                               | ✔ 500+ premium blocks for marketing, eCommerce and apps   |
| 14 examples                             | ✔ 70 real-world examples                                  |
|                                         | ✔ Animated illustrations that follow your theme           |
| Light and dark mode                     | ✔ Premium website templates                               |
| shadcn registry for free items          | ✔ Theme Generator and Page Builder                        |
| MIT license                             | ✔ MCP server for Claude Code, Cursor and other AI editors |
|                                         | ✔ Lifetime access and free updates                        |

✅ [Get Shadcn UI Kit Pro](https://shadcnuikit.com/pricing) to unlock everything with a one-time payment.

## ❓ FAQ

**Is Shadcn UI Kit free?**
This repository is free and open source under the MIT license. It includes 527 components, free blocks, examples and an admin dashboard template. The premium dashboards, blocks, templates and tools are available with [Shadcn UI Kit Pro](https://shadcnuikit.com/pricing).

**Does it work with Radix UI and Base UI?**
Yes. Every component works with both Radix UI and Base UI primitives, so you can use it in any shadcn/ui setup.

**Can I use it with Vite, Remix or TanStack Start?**
Yes. The components are plain React and Tailwind CSS. Replace `next/link` and `next/image` with regular elements when you use them outside of Next.js.

**Can I use it in commercial projects?**
Yes. The free edition is MIT licensed, so you can use it in personal, commercial and client projects.

**Is this an official shadcn/ui project?**
No. Shadcn UI Kit is an independent product built on top of shadcn/ui and is not affiliated with the official shadcn/ui project.

## ✉️ Contact

Toby Belhome: [@TobyBelhome](https://x.com/TobyBelhome) on X, or email [hello@tobybelhome.com](mailto:hello@tobybelhome.com).

Found a bug or have an idea? [Open an issue](https://github.com/bundui/shadcn-ui-kit/issues).

## 📄 License

Released under the [MIT License](LICENSE).

<p align="right">(<a href="#readme-top">back to top</a>)</p>
```

## `package.json`

```json
{
  "name": "shadcn-ui-kit-free",
  "version": "1.0.0",
  "private": true,
  "packageManager": "pnpm@11.21.0",
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "registry:build": "shadcn build"
  },
  "dependencies": {
    "@base-ui/react": "^1.2.0",
    "@dnd-kit/core": "^6.3.1",
    "@dnd-kit/modifiers": "^7.0.0",
    "@dnd-kit/sortable": "^8.0.0",
    "@dnd-kit/utilities": "^3.2.2",
    "@hookform/resolvers": "^3.10.0",
    "@remixicon/react": "^4.8.0",
    "@tabler/icons-react": "^3.36.1",
    "@tailwindcss/postcss": "^4.1.18",
    "@tanstack/react-table": "^8.21.3",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "cmdk": "^1.1.1",
    "date-fns": "^3.6.0",
    "embla-carousel-auto-scroll": "^8.6.0",
    "embla-carousel-autoplay": "^8.0.0",
    "embla-carousel-react": "^8.6.0",
    "emblor": "^1.4.8",
    "hast-util-to-jsx-runtime": "^2.3.6",
    "input-otp": "^1.4.2",
    "lucide-react": "^0.511.0",
    "motion": "^12.23.22",
    "next": "16.2.6",
    "next-themes": "^0.4.6",
    "nextjs-toploader": "^3.7.15",
    "prettier-plugin-tailwindcss": "^0.7.2",
    "radix-ui": "latest",
    "react": "19.2.4",
    "react-copy-to-clipboard": "^5.1.0",
    "react-day-picker": "^10.0.1",
    "react-dom": "19.2.4",
    "react-hook-form": "^7.56.4",
    "react-medium-image-zoom": "^5.4.9",
    "react-payment-inputs": "^1.2.0",
    "react-phone-number-input": "^3.4.14",
    "react-resizable-panels": "^2.1.9",
    "react-use-measure": "^2.1.1",
    "recharts": "3.8.0",
    "rough-notation": "^0.5.1",
    "shadcn": "^4.12.0",
    "sonner": "^2.0.3",
    "tailwind-merge": "^3.6.0",
    "use-mask-input": "^3.5.2",
    "vaul": "^1.1.2",
    "zod": "^3.25.28",
    "zustand": "^5.0.1"
  },
  "devDependencies": {
    "@tailwindcss/typography": "latest",
    "@types/node": "^20",
    "@types/react": "19.2.14",
    "@types/react-copy-to-clipboard": "^5.0.7",
    "@types/react-dom": "19.2.3",
    "@types/react-payment-inputs": "^1.1.4",
    "postcss": "^8",
    "prettier": "^3.8.0",
    "shiki": "^1.12.1",
    "tailwindcss": "^4.2.0",
    "tw-animate-css": "^1.4.0",
    "typescript": "^5"
  },
  "pnpm": {
    "overrides": {
      "@types/react": "19.2.14",
      "@types/react-dom": "19.2.3",
      "lodash": "^4.18.0",
      "ws@8": "^8.21.0",
      "js-yaml@3": "^3.15.0",
      "js-yaml@4": "^4.3.0",
      "defu": "^6.1.5",
      "form-data@4": "^4.0.6",
      "fast-uri@3": "^3.1.4",
      "picomatch@2": "^2.3.2",
      "picomatch@4": "^4.0.4",
      "brace-expansion@1": "^1.1.16",
      "brace-expansion@2": "^2.1.2",
      "brace-expansion@>=3.0.0 <5.0.7": ">=5.0.7",
      "kysely": "^0.28.17",
      "sharp": "^0.35.0",
      "js-cookie": "^3.0.7",
      "esbuild@>=0.27.3 <0.28.1": ">=0.28.1",
      "@babel/core": "^7.29.6",
      "@hono/node-server@2": "^2.0.5",
      "esbuild@<=0.24.2": ">=0.25.0",
      "prismjs": "^1.30.0",
      "yaml@1": "^1.10.3",
      "postcss@8": "^8.5.10",
      "@hono/node-server@1": "^2.0.5"
    }
  }
}
```

## `components.json`

```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "radix-luma",
  "rsc": true,
  "tsx": true,
  "tailwind": {
    "config": "",
    "css": "app/globals.css",
    "baseColor": "neutral",
    "cssVariables": true,
    "prefix": ""
  },
  "iconLibrary": "lucide",
  "rtl": false,
  "menuColor": "default-translucent",
  "menuAccent": "subtle",
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui",
    "lib": "@/lib",
    "hooks": "@/hooks"
  },
}
```

## `next.config.ts`

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
      {
        protocol: "http",
        hostname: "**",
      },
    ],
  },
};

export default nextConfig;
```

## `app/globals.css`

```css
@import "tailwindcss";
@import "tw-animate-css";
@import "shadcn/tailwind.css";

@plugin "@tailwindcss/typography";

@custom-variant dark (&:is(.dark *));

:root {
  --base-50: oklch(0.96 0 0);
  --base-100: oklch(0.967 0.0027 286.38);
  --base-200: oklch(0.92 0.0053 286.32);
  --base-300: oklch(0.871 0.008 286.29);
  --base-400: oklch(0.705 0.012 286.07);
  --base-500: oklch(0.552 0.016 285.94);
  --base-600: oklch(0.5 0.01 286.04);
  --base-700: oklch(0.37 0.012 285.81);
  --base-800: oklch(0.274 0.008 286.03);
  --base-900: oklch(0.21 0.0053 285.89);
  --base-950: oklch(0.141 0.004 285.83);
  --base-1000: oklch(0.096 0.0027 285.79);
  --card: oklch(1 0 0);
  --card-foreground: oklch(0.145 0 0);
  --popover: oklch(1 0 0);
  --popover-foreground: oklch(0.145 0 0);
  --primary: oklch(0.205 0 0);
  --primary-foreground: oklch(0.985 0 0);
  --secondary: oklch(0.97 0 0);
  --secondary-foreground: oklch(0.205 0 0);
  --muted: oklch(0.97 0 0);
  --muted-foreground: oklch(0.556 0 0);
  --accent: oklch(0.97 0 0);
  --accent-foreground: oklch(0.205 0 0);
  --destructive: oklch(0.577 0.245 27.325);
  --border: oklch(0.922 0 0);
  --input: oklch(0.922 0 0);
  --ring: oklch(0.708 0 0);
  --chart-1: oklch(0.87 0 0);
  --chart-2: oklch(0.556 0 0);
  --chart-3: oklch(0.439 0 0);
  --chart-4: oklch(0.371 0 0);
  --chart-5: oklch(0.269 0 0);
  --radius: 0.45rem;
  --sidebar: oklch(0.985 0 0);
  --sidebar-foreground: oklch(0.145 0 0);
  --sidebar-primary: oklch(0.205 0 0);
  --sidebar-primary-foreground: oklch(0.985 0 0);
  --sidebar-accent: oklch(0.97 0 0);
  --sidebar-accent-foreground: oklch(0.205 0 0);
  --sidebar-border: oklch(0.922 0 0);
  --sidebar-ring: oklch(0.708 0 0);
  --background: oklch(1 0 0);
  --foreground: oklch(0.145 0 0);
}

.dark {
  --background: oklch(0.145 0 0);
  --foreground: oklch(0.985 0 0);
  --card: oklch(0.205 0 0);
  --card-foreground: oklch(0.985 0 0);
  --popover: oklch(0.205 0 0);
  --popover-foreground: oklch(0.985 0 0);
  --primary: oklch(0.922 0 0);
  --primary-foreground: oklch(0.205 0 0);
  --secondary: oklch(0.269 0 0);
  --secondary-foreground: oklch(0.985 0 0);
  --muted: oklch(0.269 0 0);
  --muted-foreground: oklch(0.708 0 0);
  --accent: oklch(0.269 0 0);
  --accent-foreground: oklch(0.985 0 0);
  --destructive: oklch(0.704 0.191 22.216);
  --border: oklch(1 0 0 / 10%);
  --input: oklch(1 0 0 / 15%);
  --ring: oklch(0.556 0 0);
  --chart-1: oklch(0.87 0 0);
  --chart-2: oklch(0.556 0 0);
  --chart-3: oklch(0.439 0 0);
  --chart-4: oklch(0.371 0 0);
  --chart-5: oklch(0.269 0 0);
  --sidebar: oklch(0.205 0 0);
  --sidebar-foreground: oklch(0.985 0 0);
  --sidebar-primary: oklch(0.488 0.243 264.376);
  --sidebar-primary-foreground: oklch(0.985 0 0);
  --sidebar-accent: oklch(0.269 0 0);
  --sidebar-accent-foreground: oklch(0.985 0 0);
  --sidebar-border: oklch(1 0 0 / 10%);
  --sidebar-ring: oklch(0.556 0 0);
}

@theme inline {
  --animate-scroll: scroll var(--animation-duration, 40s)
    var(--animation-direction, forwards) linear infinite;

  @keyframes scroll {
    to {
      transform: translate(calc(-50% - 0.5rem));
    }
  }

  @keyframes pulse-dot {
    0%,
    100% {
      transform: scale(1);
      opacity: 0.8;
    }
    50% {
      transform: scale(1.5);
      opacity: 1;
    }
  }

  --font-sans: var(--font-sans);
  --font-heading: var(--font-heading);
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --color-chart-1: var(--chart-1);
  --color-chart-2: var(--chart-2);
  --color-chart-3: var(--chart-3);
  --color-chart-4: var(--chart-4);
  --color-chart-5: var(--chart-5);
  --color-sidebar: var(--sidebar);
  --color-sidebar-foreground: var(--sidebar-foreground);
  --color-sidebar-primary: var(--sidebar-primary);
  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
  --color-sidebar-accent: var(--sidebar-accent);
  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
  --color-sidebar-border: var(--sidebar-border);
  --color-sidebar-ring: var(--sidebar-ring);

  @keyframes text-gradient {
    to {
      background-position: 200% center;
    }
  }

  @keyframes caret-blink {
    0%,
    70%,
    100% {
      opacity: 1;
    }
    20%,
    50% {
      opacity: 0;
    }
  }

  --radius-2xl: calc(var(--radius) + 8px);

  --radius-3xl: calc(var(--radius) + 12px);

  --radius-4xl: calc(var(--radius) + 16px);
}

.react-tweet-theme {
  --tweet-container-margin: 0 !important;
  --tweet-bg-color: var(--background) !important;
  --tweet-bg-color-hover: var(--card) !important;
  --tweet-border: 1px solid var(--border) !important;
}

@utility container {
  margin-inline: auto;
  padding-inline: 1rem;
  @media (width >= --theme(--breakpoint-sm)) {
    max-width: none;
  }
  @media (width >= --theme(--breakpoint-lg)) {
    padding-inline: 1.5rem;
  }
  @media (width >= 1500px) {
    max-width: 1500px;
  }
}

@layer base {
  * {
    @apply border-border outline-ring/50;
  }

  body {
    @apply bg-background text-foreground;
  }

  article p {
    @apply text-muted-foreground mb-4 leading-relaxed;
  }

  article h2 {
    @apply mt-8 mb-4 text-2xl;
  }

  article ul {
    @apply text-muted-foreground ms-8 space-y-2;
  }
  .maplibregl-popup-content {
    @apply bg-transparent! shadow-none! p-0! rounded-none!;
  }
  .maplibregl-popup-tip {
    @apply hidden!;
  }
  html {
    @apply font-sans;
  }
}

@layer base {
  pre::-webkit-scrollbar {
    width: 5px;
  }
  pre::-webkit-scrollbar-track {
    background: transparent;
  }
  pre::-webkit-scrollbar-thumb {
    background: var(--border);
    border-radius: 5px;
  }
  pre {
    scrollbar-width: thin;
    scrollbar-color: var(--border) transparent;
  }
}

@layer base {
  [data-slot="button"],
  [data-slot="dropdown-menu-item"],
  [data-slot="command-item"],
  [data-slot="toggle-group-item"],
  [data-slot="dropdown-menu-trigger"],
  [data-slot="popover-trigger"],
  [data-slot="tooltip-trigger"],
  [data-slot="dialog-trigger"],
  [data-slot="tabs-trigger"] {
    @apply cursor-pointer!;
  }
}

.embla__progress {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  z-index: 10;
  background-color: rgba(0, 0, 0, 0.1);
  border-radius: 0;
}

.embla__progress--hidden {
  display: none;
}

.embla__progress__bar {
  transform-origin: 0%;
  animation: embla-progress linear forwards;
}

@keyframes embla-progress {
  from {
    transform: scaleX(0);
  }
  to {
    transform: scaleX(1);
  }
}
```

## `app/layout.tsx`

```tsx
import React from "react";
import { Inter as FontSans } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import NextTopLoader from "nextjs-toploader";
import { ThemeProvider } from "@/components/theme-provider";
import { cn } from "@/lib/utils";

const inter = FontSans({ subsets: ["latin"], variable: "--font-sans" });

const calSansHeading = localFont({
  src: "./fonts/CalSans-SemiBold.woff2",
  variable: "--font-heading",
  weight: "600",
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("font-sans", inter.variable, calSansHeading.variable)}
    >
      <body
        className={cn(
          inter.variable,
          calSansHeading.variable,
          "font-sans tracking-[-0.25px] antialiased",
        )}
      >
        <NextTopLoader
          height={2}
          color="var(--color-blue-500)"
          showSpinner={false}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
```

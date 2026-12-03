# EasyDeliveryPro

Marketing website and product showcase for **EasyDeliveryPro** — an all-in-one farm, dairy, florist, meal, and local food subscription box platform with 0% gross sales commission, route management, and managed web hosting.

## Old to New Transition

Modern redesign of the original [EasyDeliveryPro website](https://easydeliverypro.com/):

| Old Website ([easydeliverypro.com](https://easydeliverypro.com/)) | New Redesign |
| :---: | :---: |
| ![Old EasyDeliveryPro Website](public/transition/old.png) | ![New EasyDeliveryPro Website](public/transition/new.png) |

## Tech Stack

- **Framework:** [Next.js 16.4.6](https://nextjs.org/) (App Router, Turbopack, Cache Components)
- **UI & Language:** React 19.3.0, TypeScript 5
- **Styling:** Tailwind CSS 4.3.3 (`@tailwindcss/turbopack`), `cn`, `class-variance-authority`
- **Components & Primitives:** `@base-ui/react`, custom `shadcn/ui`-style primitives, `@react-bits` (`BlurText`, `CountUp`, `DotGrid`, `SpotlightCard`)
- **Motion & Icons:** `motion` (Framer Motion), `pulsoicon-react`

## Routes

| Route | Description |
| --- | --- |
| `/` | Landing page (hero, interactive EDP Operations Console on desktop, industries overview, key features, software comparison, testimonials, FAQ & demo request) |
| `/industries` | Editorial showcase for Produce, Dairy, Flower, Meal, and Poultry businesses + Free Trial request form |
| `/pricing` | Monthly/yearly billing toggle, Basic / Pro / Plus plans, modular add-ons, and 0% commission savings calculator |
| `/customer-features` | Customer storefront & self-serve portal showcase |
| `/admin-features` | Farm & delivery operations admin console showcase |
| `/blog` | Paginated blog listing (12 posts, 6 per page) backed by `data/blogs.ts` |
| `/blog/[slug]` | Statically prerendered blog article pages with collapsible Table of Contents and Recent Posts sidebar |
| `/webstories` | Farm news & industry insights web stories grid |
| `/privacy-policy` | Privacy policy page |

## Project Structure

```text
easydeliverypro/
├── app/
│   ├── admin-features/page.tsx          # Admin features route
│   ├── blog/
│   │   ├── [slug]/page.tsx              # Dynamic blog detail route (generateStaticParams)
│   │   └── page.tsx                     # Blog listing route
│   ├── customer-features/page.tsx       # Customer features route
│   ├── industries/page.tsx              # Industries route
│   ├── pricing/page.tsx                 # Pricing route
│   ├── privacy-policy/page.tsx          # Privacy policy route
│   ├── webstories/page.tsx              # Web stories route
│   ├── favicon.ico
│   ├── globals.css                      # Tailwind v4 theme tokens & global styles
│   ├── layout.tsx                       # Root layout with SupportChatWidget & MobileBottomNav
│   └── page.tsx                         # Homepage
├── components/
│   ├── blog/
│   │   ├── BlogContent.tsx              # Blog grid & pagination
│   │   └── BlogDetailContent.tsx        # Article renderer, TOC & Recent Posts sidebar
│   ├── chat/
│   │   └── SupportChatWidget.tsx        # Floating support chat button & window
│   ├── features/
│   │   └── FeatureShowcasePage.tsx      # Shared Customer/Admin features layout
│   ├── industries/
│   │   └── IndustriesPageContent.tsx    # Industries bento showcase & trial form
│   ├── landing/
│   │   ├── ComparisonAndPricing.tsx     # Comparison table, pricing plans, add-ons & calculator
│   │   ├── Footer.tsx                   # Compact footer (hidden on mobile, short on tablet)
│   │   ├── HeroSection.tsx              # Homepage hero & EDP Operations Console
│   │   ├── IndustriesAndFeatures.tsx    # Homepage industries switcher & key features grid
│   │   ├── Navbar.tsx                   # Responsive header & mobile drawer
│   │   └── TestimonialsAndFaq.tsx       # Customer testimonials, FAQ accordion & demo form
│   ├── layout/
│   │   ├── MobileBottomNav.tsx          # Fixed bottom navigation bar for mobile & tablet
│   │   └── PageHero.tsx                 # Shared subpage hero with DotGrid & BlurText
│   ├── ui/
│   │   ├── accordion.tsx
│   │   ├── badge.tsx
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   └── tabs.tsx
│   ├── webstories/
│   │   └── WebStoriesContent.tsx        # Web stories grid
│   ├── BlurText.tsx                     # Animated heading component
│   ├── CountUp.tsx                      # Animated metric counter
│   ├── DotGrid.tsx                      # Interactive background dot grid
│   └── SpotlightCard.tsx                # Interactive spotlight card wrapper
├── data/
│   └── blogs.ts                         # Blog metadata, TOC items, and full article blocks
└── public/
    ├── images/
    │   ├── blog/                        # Blog cover images (blog-1..12.png) & inline article images
    │   ├── features/                    # Admin UI (admin-ui-1..6.jpg) & customer (customer-1..4.jpg) visuals
    │   ├── industries/                  # Industry photos (dairy.jpg, flower.jpg, meal.jpg, produce.jpg)
    │   ├── web-stories/                 # Web story posters (story-1..8)
    │   ├── logo-mark.png
    │   └── logo.png
    └── transition/
        ├── old.png                      # Original easydeliverypro.com screenshot
        └── new.png                      # Redesigned EasyDeliveryPro screenshot
```

## Getting Started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` — Start the Next.js development server
- `npm run build` — Create an optimized production build
- `npm run start` — Start the production server
- `npm run lint` — Run ESLint across the codebase
- `npx tsc --noEmit` — Run TypeScript typechecking

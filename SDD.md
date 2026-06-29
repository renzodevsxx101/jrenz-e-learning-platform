## 1. Project Overview
- **Product Name:** SkillCrest
- **Objective:** Build a modern, conversion-focused landing page for SkillCrest, an online learning platform connecting students with industry experts through live and on-demand courses.
- **Target Audience:** Career-changers, freelance professionals, college students, and lifelong learners aged 18–45.
- **Primary CTA:** "Start Free Trial" / "Browse Courses"

## 2. Design System

### 2.1 Color Palette
- **Primary (Brand):** `#1E3A5F` (Deep Slate Blue) — headlines, nav background, footer
- **Secondary (Interactive):** `#7C3AED` (Vivid Violet) — buttons, links, active states
- **Accent (Highlights):** `#F59E0B` (Amber) — badges, ratings, sale tags, decorative accents
- **Background (Main):** `#FFFFFF` (White) — default page background
- **Background (Alt):** `#F8FAFC` (Cool Gray 50) — alternating section backgrounds
- **Text (Body):** `#475569` (Slate 600) — paragraph text
- **Text (Muted):** `#94A3B8` (Slate 400) — secondary labels, captions

### 2.2 Typography
- **Font Family:** Inter (Sans-serif). Fallback: system-ui.
- **H1 (Hero):** 56px / Weight 800 / Line Height 1.15 / Color: Primary
- **H2 (Section Titles):** 36px / Weight 700 / Line Height 1.25 / Color: Primary
- **H3 (Card Titles):** 20px / Weight 600 / Line Height 1.3 / Color: Primary
- **Body:** 16px / Weight 400 / Line Height 1.6 / Color: Text Body
- **Small:** 14px / Weight 500 / Line Height 1.5 / Color: Text Muted

### 2.3 Spacing & Layout
- **Max Content Width:** 1200px, centered
- **Section Padding:** 96px top/bottom (desktop), 48px (mobile)
- **Border Radius:** 16px for cards, 8px for buttons, 9999px for pill CTAs
- **Shadows:** `0 1px 3px rgba(0,0,0,0.06)` (subtle), `0 10px 25px rgba(0,0,0,0.08)` (hover)

## 3. Component Architecture

### 3.1 Navigation Bar
- **Background:** White with 12px bottom blur border (`border-b border-slate-100`)
- **Left:** "SkillCrest" wordmark in Primary color, Weight 800
- **Center (desktop):** Explore Courses (dropdown) | For Business | Teach on SkillCrest | About
- **Right:** "Log In" text link → "Start Free Trial" violet pill button
- **Mobile:** Hamburger icon (left), wordmark (center), "Free Trial" mini button (right)

### 3.2 Hero Section
- **Layout:** Two-column (text left, mockup/illustration right), full bleed
- **Badge:** Top-left small amber badge: "New: AI-powered course recommendations"
- **H1:** "Learn from the best, build your future"
- **Subtitle:** "Live and on-demand courses taught by industry experts. Join 50,000+ learners already growing with SkillCrest."
- **CTA Row:** "Start Free Trial" (violet pill) | "Watch Demo →" (text link)
- **Trust Microcopy:** "No credit card required • 7-day free trial • Cancel anytime"
- **Right Column:** A rounded-2xl placeholder box labeled "Preview" with a subtle play button icon overlay

### 3.3 Trust Bar
- **Background:** Alt (`#F8FAFC`)
- **Layout:** Centered text row, no cards
- **Copy:** "Trusted by teams at" followed by company names in muted text: "Stripe • Intercom • Zapier • Notion • Vercel"
- **Height:** Compact (py-8)

### 3.4 How It Works
- **Background:** White
- **Header:** Centered H2 "How it works" with a small subtitle "From zero to job-ready in three simple steps"
- **Layout:** Three columns, each with a large violet step number ("01", "02", "03"), title, and description
  - **01 — Choose your path:** "Browse 200+ expert-led courses across tech, design, business, and more."
  - **02 — Learn by doing:** "Hands-on projects, quizzes, and real-world assignments that stick."
  - **03 — Advance your career:** "Earn certificates, build your portfolio, and land your next role."
- **Bottom CTA:** "Browse all courses →" centered link

### 3.5 Popular Courses
- **Background:** Alt (`#F8FAFC`)
- **Header:** Centered H2 "Popular courses" with a "View all →" link on the right
- **Layout:** CSS grid (auto-fit, min 280px), 6 course cards
- **Each Card:**
  - Category badge (amber bg, dark text): e.g. "Design", "Engineering", "Business"
  - H3 course title
  - Instructor name (muted text)
  - Rating row: star icon + "4.8 (2.4k reviews)"
  - Price: original "$199" (strikethrough) + sale "$79"
  - "Enroll Now" outline button at bottom
- **Course Titles (one per card):**
  1. UI/UX Design Fundamentals — Janet Kim
  2. Full-Stack JavaScript Bootcamp — Marcos Velez
  3. Data Science with Python — Dr. Aisha Patel
  4. Product Management 101 — Ryan O'Brien
  5. Motion Design in After Effects — Lina Choi
  6. AWS Solutions Architect Prep — Tom Adler

### 3.6 Instructor Spotlight
- **Background:** White
- **Header:** Centered H2 "Learn from industry experts"
- **Layout:** Three instructor cards in a row
- **Each Card:**
  - Avatar placeholder (circle, 80px, gray bg with initials)
  - Name (H3)
  - Title/role (small, muted)
  - Short bio (body text, 2 lines max)
  - "View courses →" link
- **Instructors:**
  1. **Dr. Aisha Patel** — Lead Data Scientist at Google | "Making complex data concepts simple for everyone."
  2. **Marcos Velez** — Senior Engineer at Vercel | "I teach the stack I use every day to ship production apps."
  3. **Lina Choi** — Motion Designer at Airbnb | "Bring your creative ideas to life with motion."

### 3.7 Testimonials
- **Background:** Violet (`#7C3AED`) — full section tinted
- **Text Color:** White
- **Header:** Centered H2 "What our learners say" in white
- **Layout:** Three testimonial cards in a row
- **Card Style:** White bg (opacity 95%), rounded-2xl, p-6
- **Each Card:**
  - Star rating (5 stars via inline SVG or text)
  - Quote (body text, italic)
  - Author name + role (small)
- **Quotes:**
  1. "I switched careers from marketing to UX design in 5 months. SkillCrest made it possible." — Sarah K., UX Designer at Shopify
  2. "The AWS prep course was incredibly thorough. Passed my exam on the first try." — James T., Cloud Engineer
  3. "I love that I can learn at my own pace while working full-time. The projects are really practical." — Priya M., Freelance Developer

### 3.8 Pricing Section
- **Background:** Alt (`#F8FAFC`)
- **Header:** Centered H2 "Simple, transparent pricing"
- **Layout:** Three columns — "Free", "Pro", "Teams"
- **Tier Cards:** White bg, rounded-2xl, p-8. The "Pro" card should visually pop (slightly larger or with a "Most popular" amber badge).
- **Free ($0/mo):** 5 free lessons, Community access, Basic quizzes
- **Pro ($29/mo):** Unlimited courses, Certificates, Projects & portfolio, Priority support. *Most popular badge.*
- **Teams ($99/mo):** All Pro features, Team dashboards, Custom learning paths, Analytics & reports
- **Each Card:** CTA button at bottom matching the tier (Free → "Get started", Pro → "Start Free Trial", Teams → "Contact Sales")

### 3.9 Final CTA Banner
- **Background:** Primary (`#1E3A5F`)
- **Layout:** Centered, single column, py-20
- **Text:** White
- **H2:** "Ready to level up your skills?"
- **Subtitle:** "Join 50,000+ learners and start building your future today."
- **Button:** "Start Your Free Trial" (violet pill, 18px font)

### 3.10 Footer
- **Background:** Primary (`#1E3A5F`)
- **Text:** White for headings, muted (`#94A3B8`) for links
- **Layout:** 4 columns
  - **Col 1:** "SkillCrest" wordmark + tagline "Learn without limits." + social icons row (placeholder circles)
  - **Col 2:** "Courses" — Design, Engineering, Data Science, Business, Motion Design
  - **Col 3:** "Company" — About, Blog, Careers, Press, Partners
  - **Col 4:** "Support" — Help Center, Contact Us, Refund Policy, Accessibility
- **Bottom Bar:** "© 2026 SkillCrest, Inc. All rights reserved." centered, small muted text

## 4. Responsive Behavior
- **Breakpoint:** 768px
- **Mobile layout:** Single column everywhere. Cards stack vertically.
- **Nav:** Center links hidden behind hamburger.
- **Hero:** Text on top, illustration below.
- **Grids:** Auto-fit columns collapse to single.
- **Padding:** Section padding reduced by 50% on mobile.
- **Pricing:** Stacks vertically, Pro card highlighted with border instead of size difference.

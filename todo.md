# Youth Tech Website - Modern React Version

## Overview
Recreate the Youth Tech website using React, TypeScript, and Tailwind CSS with modern animations and responsive design.

## Core Pages & Components to Create

### 1. Layout Components
- **Header/Navigation** (`src/components/Header.tsx`)
  - Fixed navigation with logo
  - Mobile hamburger menu with smooth animations
  - Active link highlighting
  - Scroll-based shadow effects

- **Footer** (`src/components/Footer.tsx`)
  - Multi-column layout with links
  - Social media icons
  - Contact information

### 2. Main Pages
- **Home Page** (`src/pages/Index.tsx`)
  - Hero section with background image and animations
  - Impact statistics section
  - Featured programs grid
  - Call-to-action section

- **About Page** (`src/pages/About.tsx`)
  - Mission section with image
  - Vision & Values cards
  - Wikipedia project highlight
  - Timeline/story section

- **Programs Page** (`src/pages/Programs.tsx`)
  - Featured Wikipedia project section
  - Programs grid with detailed cards
  - Benefits section
  - Application CTA

- **Contact Page** (`src/pages/Contact.tsx`)
  - Contact form
  - Contact information cards
  - Social links
  - FAQ section

### 3. Reusable Components
- **ProgramCard** - For displaying program information
- **ImpactCard** - For statistics display
- **TeamMember** - For team member profiles
- **AnimatedSection** - For scroll-based animations

### 4. Key Features to Implement
- Smooth page transitions using React Router
- Scroll-triggered animations using Framer Motion
- Responsive design for all screen sizes
- Modern gradient backgrounds and glassmorphism effects
- Interactive hover effects on cards
- Mobile-first navigation
- Optimized images and performance

### 5. Color Scheme & Branding
- Primary: #2F868F (teal)
- Secondary: #f97316 (orange)
- Accent: #10b981 (emerald)
- Modern gradients and shadows

### 6. Animation Strategy
- Fade-in animations for sections on scroll
- Smooth hover transitions for cards
- Mobile menu slide animations
- Hero text stagger animations
- Loading states for better UX

## File Structure
```
src/
├── components/
│   ├── ui/ (shadcn components)
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── ProgramCard.tsx
│   ├── ImpactCard.tsx
│   └── AnimatedSection.tsx
├── pages/
│   ├── Index.tsx
│   ├── About.tsx
│   ├── Programs.tsx
│   └── Contact.tsx
├── lib/
│   └── utils.ts
└── App.tsx
```

This implementation will focus on creating a modern, performant, and visually appealing website that improves upon the original while maintaining all core functionality.
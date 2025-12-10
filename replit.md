# Jazz Calisthenics - 7-Day Challenge Landing Page

## Overview

Jazz Calisthenics is a marketing landing page for a 7-day live challenge that combines calisthenics training with jazz music philosophy. The project is built as a single-page application (SPA) using React and TypeScript, with a focus on lead generation through an interactive quiz modal that collects participant information before redirecting to a payment processor (Kiwify).

The application presents an immersive, editorial-style experience with smooth animations, responsive design, and a warm color palette inspired by jazz aesthetics. It's designed to convert visitors into participants through storytelling, social proof, and a guided qualification process.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18.3.1 with TypeScript in strict mode (disabled for flexibility)
- **Rationale**: React provides a component-based architecture ideal for building interactive landing pages. TypeScript adds type safety while strict mode is disabled to allow rapid iteration during development.
- **Build Tool**: Vite with SWC plugin for fast compilation and hot module replacement
- **Routing**: React Router v6 with a simple two-route structure (Index page and 404 catch-all)

**UI Component Library**: Radix UI primitives with shadcn/ui patterns
- **Rationale**: Radix provides unstyled, accessible primitives that can be customized to match the brand. shadcn/ui offers pre-built component patterns that accelerate development.
- **Custom Components**: All UI components are located in `src/components/ui/` and follow the shadcn/ui convention of being copy-paste friendly

**Styling System**: Tailwind CSS with custom design tokens
- **Rationale**: Utility-first CSS enables rapid UI development and consistent spacing/sizing. Custom CSS variables (defined in `src/index.css`) provide brand-specific colors.
- **Custom Theme**: Warm editorial palette with bronze/brown accents, cream backgrounds, and sage/blue highlights to evoke jazz aesthetics
- **Typography**: Playfair Display (serif) for headings, Inter (sans-serif) for body text

**Animation Library**: Framer Motion
- **Rationale**: Declarative animations with scroll-triggered reveals enhance the storytelling experience without overwhelming the user
- **Usage**: Fade-in and slide-up animations on section reveals, smooth transitions on interactive elements

**State Management**: React hooks (useState, useRef) with no global state library
- **Rationale**: The application has minimal state requirements (quiz modal open/closed, form data), making hooks sufficient without introducing complexity
- **Form Handling**: React Hook Form with Zod resolvers for the quiz modal (inferred from package.json dependencies)

### Page Structure

The single-page application consists of these key sections:
1. **Hero Section**: Full-screen introduction with CTA to open quiz
2. **About Section**: Philosophy explanation (Jazz + Calisthenics)
3. **Challenge Days**: 7-day breakdown with daily themes
4. **For Who Section**: Target audience identification
5. **CTA Banner**: Final conversion push before footer
6. **Quiz Modal**: Multi-step lead capture form

### Lead Generation Flow

**Quiz Modal System**:
- Multi-step form capturing: name, email, WhatsApp, current state, blockers, energy levels, time availability, nutrition, calisthenics experience, jazz preference, motivation, commitment level, VIP interest, and LGPD consent
- Contextual "interludes" between steps that provide personalized encouragement based on user responses
- **Rationale**: The qualification process filters leads while building commitment through the investment of time and self-reflection
- Final redirect to Kiwify checkout URL: `https://pay.kiwify.com.br/mRbijgS`

### Responsive Design Strategy

**Mobile-First Approach**: All components use responsive Tailwind classes (sm:, md:, lg: breakpoints)
- **Breakpoints**: 768px (md) is the primary mobile/desktop threshold
- **Custom Hook**: `useIsMobile()` hook provides JavaScript-based responsive logic
- **Rationale**: Ensures optimal experience across devices, critical for a conversion-focused landing page

### SEO & Metadata Strategy

**Rich Metadata**: Comprehensive Open Graph, Twitter Cards, and structured data (Schema.org Event)
- **Rationale**: Maximizes social sharing potential and search engine visibility
- **Language**: Portuguese (pt-BR) with localized content throughout
- **Canonical URL**: https://jazzcalisthenics.com (configured but domain may not be live)

### Code Quality Tooling

**Linting**: ESLint with TypeScript support, React Hooks rules, and React Refresh
- Disabled rules: `@typescript-eslint/no-unused-vars` to allow rapid development
- **Build Modes**: Separate development and production builds with conditional component tagging via Lovable tagger plugin

## External Dependencies

### UI Component Libraries
- **@radix-ui/react-***: Comprehensive collection of accessible UI primitives (accordion, dialog, dropdown, select, tabs, toast, etc.)
- **cmdk**: Command menu component for potential future features
- **lucide-react**: Icon library (v0.462.0) for consistent iconography
- **embla-carousel-react**: Carousel component for potential image galleries
- **react-day-picker**: Date picker with date-fns integration
- **next-themes**: Theme management system (dark/light mode capability, though only light mode is currently used)

### Animation & Interaction
- **framer-motion**: Declarative animation library (v12.23.25)
- **class-variance-authority**: Type-safe variant styling for components
- **tailwind-merge**: Utility for merging Tailwind classes without conflicts

### Form Handling
- **react-hook-form**: Performant form library with validation
- **@hookform/resolvers**: Integration layer for validation schemas
- **input-otp**: OTP input component for potential authentication features

### State Management & Data Fetching
- **@tanstack/react-query**: Async state management (v5.83.0), though no server requests are currently implemented
- **Rationale**: Included for potential future features like newsletter signup or analytics tracking

### Development Tools
- **Vite**: Fast build tool with hot module replacement
- **@vitejs/plugin-react-swc**: React plugin using SWC compiler for speed
- **lovable-tagger**: Development-only component tagging for the Lovable platform
- **TypeScript**: Type safety with relaxed strictness settings
- **ESLint**: Code quality and consistency

### Payment Integration
- **Kiwify**: Brazilian payment processor (external service, not an npm package)
- **Integration Method**: Direct redirect to hosted checkout page
- **Rationale**: Minimal integration complexity, handles PCI compliance externally

### Hosting & Deployment
- **Lovable Platform**: The project is built and managed via Lovable (https://lovable.dev)
- **Rationale**: Streamlined deployment pipeline with automatic commits from the Lovable editor
- **Build Output**: Static files suitable for any hosting provider

### Analytics & Tracking
- No analytics libraries currently installed
- Potential future integrations: Google Analytics, Meta Pixel, or PostHog for conversion tracking

### Backend & CRM Integration (Supabase)

**Database**: Supabase (PostgreSQL)
- **Connection**: Uses `@supabase/supabase-js` client
- **Environment Variables**: `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (stored in Replit Secrets)

**Database Schema**:
1. **leads** table:
   - `id` (UUID, primary key)
   - `nome` (VARCHAR)
   - `email` (VARCHAR)
   - `whatsapp` (VARCHAR)
   - `lgpd` (BOOLEAN)
   - `created_at` (TIMESTAMP)

2. **quiz_responses** table:
   - `id` (UUID, primary key)
   - `lead_id` (UUID, foreign key to leads)
   - `momento`, `bloqueio`, `energia`, `tempo_disponivel`, `alimentacao`, `qual_dieta`, `restricao_alimentar`, `outra_restricao`, `rotina_treino`, `calistenia`, `calistenia_objetivo`, `jazz`, `motivacao`, `compromisso`, `vip` (quiz fields)
   - `created_at` (TIMESTAMP)

**Setup Instructions**:
1. Create tables by running `supabase-schema.sql` in Supabase SQL Editor
2. Row Level Security (RLS) policies are included for anonymous insert access

**Data Flow**:
- Quiz submission saves lead data to `leads` table
- Quiz responses saved to `quiz_responses` linked by `lead_id`
- Local storage backup maintained for offline resilience
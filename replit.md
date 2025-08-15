# Portfolio Website - Shahan Nafees

## Overview

This is a professional portfolio website for Shahan Nafees, a Senior Project Engineering Leader with 20+ years of experience in Oil & Gas, EPC Construction, and Project Management across the Gulf region. The application showcases his career journey, major projects, skills, testimonials, and provides a contact form for professional inquiries.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

The frontend is built as a **Single Page Application (SPA)** using modern React technologies:

- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server for fast compilation and hot module replacement
- **Wouter** for lightweight client-side routing instead of React Router
- **Framer Motion** for smooth animations and transitions throughout the portfolio
- **Tailwind CSS** with **Shadcn/ui** component library for consistent, modern styling
- **TanStack React Query** for efficient data fetching and state management

The architecture follows a component-based design with clear separation of concerns:
- Pages contain the main route components
- Reusable UI components in the `/components` directory
- Shared utilities and data in `/lib`
- Custom hooks for common functionality

### Backend Architecture

The backend follows a **RESTful API** pattern using Express.js:

- **Express.js** server with TypeScript for type safety
- **Modular route handling** with dedicated route registration
- **Memory-based storage** with an interface pattern allowing future database integration
- **Zod validation** for request/response data validation using shared schemas
- **Error handling middleware** for centralized error management

The storage layer implements an interface pattern (`IStorage`) with a current in-memory implementation (`MemStorage`), making it easy to swap to a database solution later.

### Data Management

- **Shared schema definitions** using Drizzle ORM and Zod for type-safe data models
- **PostgreSQL-ready** database schema configuration with Drizzle Kit
- **Form validation** using React Hook Form with Zod resolvers
- **Optimistic updates** and error handling through React Query

### Styling and Design System

- **Design tokens** defined in CSS custom properties for consistent theming
- **Dark theme** as the primary color scheme with blue and yellow accent colors
- **Responsive design** with mobile-first approach using Tailwind breakpoints
- **Custom typography** using Inter, Space Grotesk, and JetBrains Mono fonts
- **Animation system** using Framer Motion for page transitions and scroll-triggered animations

### Development Experience

- **TypeScript** throughout the entire stack for type safety
- **Path aliases** configured for clean imports (`@/`, `@shared/`)
- **Hot module replacement** in development with Vite
- **ESLint and Prettier** integration (implied by the modern setup)
- **Build optimization** with separate client and server builds

## External Dependencies

### Database and Storage
- **@neondatabase/serverless** - Configured for PostgreSQL database connectivity
- **Drizzle ORM** - Type-safe database operations and schema management
- **connect-pg-simple** - PostgreSQL session store for Express sessions

### UI and Styling
- **Radix UI** - Headless UI components for accessibility and functionality
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library for smooth user interactions
- **Lucide React** - Icon library for consistent iconography

### Form Handling and Validation
- **React Hook Form** - Performant form library with minimal re-renders
- **Zod** - Schema validation for both client and server
- **@hookform/resolvers** - Integration between React Hook Form and Zod

### Development Tools
- **Vite** - Build tool and development server
- **TypeScript** - Type safety across the application
- **ESBuild** - Fast JavaScript bundler for production builds
- **PostCSS** - CSS processing with Tailwind and Autoprefixer

### Fonts and Assets
- **Google Fonts** - Inter, Space Grotesk, Architects Daughter, DM Sans, Fira Code, Geist Mono
- **Custom CSS variables** - For theming and design consistency

The application is structured to be easily deployable to various platforms, with separate build processes for client and server components, and environment-based configuration for database connections.
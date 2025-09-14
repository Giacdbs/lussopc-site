# Lusso Property Concierge

## Overview

Lusso Property Concierge is a luxury property and lifestyle management service website built as a full-stack React application. The platform serves as a sophisticated landing page for an exclusive concierge service, featuring a one-page design with smooth navigation, contact form functionality, and a premium aesthetic inspired by high-end hospitality brands.

The application showcases services including property management, lifestyle services, and bespoke concierge requests, targeting elite clients who demand discretion and exceptional attention to detail. The site emphasizes "quiet luxury" design principles with generous whitespace, elegant typography, and a sophisticated color palette.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
**Framework**: React 18 with TypeScript and Vite for fast development and building
**UI Framework**: Shadcn/ui components built on Radix UI primitives with Tailwind CSS for styling
**Routing**: Wouter for lightweight client-side routing
**State Management**: TanStack Query for server state management with custom query client configuration
**Styling**: Tailwind CSS with custom design system implementation featuring luxury-focused color palette (Sand, Stone, Charcoal) and typography (Playfair Display for headings, Inter for body text)

### Backend Architecture
**Runtime**: Node.js with Express.js server
**API Design**: RESTful endpoints with JSON request/response format
**Database Layer**: Drizzle ORM with PostgreSQL database schema
**Storage Interface**: Abstracted storage layer with both in-memory and database implementations
**Middleware**: Custom logging middleware for API request monitoring and error handling

### Database Schema
**Users Table**: Basic user management with username/password authentication
**Contact Submissions Table**: Stores form submissions with fields for name, email, phone, service type, and message
**Schema Validation**: Zod schemas for type-safe data validation on both client and server

### Component Architecture
**Design System**: Comprehensive UI component library with consistent spacing, shadows, and hover states
**Layout Components**: Modular sections (Hero, Services, About, Contact) with smooth scroll navigation
**Form Handling**: React Hook Form with Zod validation for contact form submissions
**Responsive Design**: Mobile-first approach with breakpoint-specific layouts and mobile navigation

### Development Environment
**Build System**: Vite with hot module replacement and TypeScript support
**Code Quality**: TypeScript for type safety, ESLint configuration, and path aliases for clean imports
**Asset Management**: Static asset handling with placeholder image integration

## External Dependencies

### UI and Styling
- **Radix UI**: Headless UI components for accessibility and customization
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens
- **Lucide React**: Icon library for consistent iconography
- **Class Variance Authority**: Component variant management
- **Google Fonts**: Playfair Display and Inter font families

### Data Management
- **TanStack Query**: Server state management and caching
- **React Hook Form**: Form handling and validation
- **Zod**: Schema validation for TypeScript
- **Date-fns**: Date manipulation utilities

### Database and ORM
- **Drizzle ORM**: Type-safe database query builder
- **Neon Database**: Serverless PostgreSQL database provider
- **Connect PG Simple**: PostgreSQL session store for Express

### Development Tools
- **Vite**: Fast build tool and development server
- **ESBuild**: JavaScript bundler for production builds
- **TSX**: TypeScript execution for development
- **Replit Integration**: Development environment integration and error overlay

### Form Processing
- **Built-in API**: Custom Express.js endpoints for contact form submission
- **In-memory Storage**: Fallback storage implementation for development
- **Validation Pipeline**: Server-side validation matching client-side schemas
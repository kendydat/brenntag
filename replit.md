# TPC Chemicals - Chemical Import/Export Company Website

## Overview

TPC Chemicals is a comprehensive web application for a chemical import/export company. The platform serves as both a corporate website and a business management system, featuring product catalogs, quote requests, contact management, job applications, and multilingual support. The application provides a professional interface for showcasing chemical products and services while facilitating customer interactions and business operations.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development practices
- **Routing**: Wouter for lightweight client-side routing with simple navigation patterns
- **UI Components**: Radix UI primitives with shadcn/ui for consistent, accessible component library
- **Styling**: Tailwind CSS with CSS variables for theming and responsive design
- **State Management**: TanStack Query for server state management and caching
- **Forms**: React Hook Form with Zod validation for robust form handling
- **Internationalization**: Custom language context supporting Vietnamese and English

### Backend Architecture
- **Runtime**: Node.js with Express.js server framework
- **Development**: Vite for fast development and hot module replacement
- **API Design**: RESTful API endpoints with proper error handling and validation
- **Data Validation**: Zod schemas shared between frontend and backend for type safety
- **Storage Interface**: Abstract storage pattern with in-memory implementation for development

### Database Design
- **ORM**: Drizzle ORM with PostgreSQL dialect for type-safe database operations
- **Schema Management**: Centralized schema definitions in shared directory
- **Tables**: Users, quote requests, contact messages, job applications, and products
- **Migration Strategy**: Drizzle Kit for database migrations and schema updates

### Key Features
- **Product Management**: Comprehensive catalog with categories, specifications, and multilingual content
- **Quote System**: Customer quote requests with detailed product information and requirements
- **Contact Management**: Message handling for customer inquiries and communication
- **Recruitment Portal**: Job application system with resume upload capabilities
- **Multilingual Support**: Vietnamese and English language switching with persistent preferences

### Component Architecture
- **Layout Components**: Navigation with scroll detection, footer with social links
- **Modal System**: Reusable dialogs for product details and quote requests
- **Form Components**: Validated forms with error handling and success feedback
- **UI Components**: Comprehensive component library following design system principles

### Development Workflow
- **Build System**: Vite for frontend bundling, esbuild for server compilation
- **Type Safety**: TypeScript throughout with shared types between client and server
- **Path Aliases**: Organized imports with @ and @shared prefixes for clean code structure
- **Development Server**: Hot reload with error overlay for efficient development

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, React Hook Form, TanStack Query
- **UI Library**: Radix UI components for accessibility and customization
- **Styling**: Tailwind CSS with PostCSS for processing
- **Validation**: Zod for schema validation and type inference
- **Date Handling**: date-fns for date manipulation and formatting

### Database and ORM
- **Database**: PostgreSQL with Neon serverless configuration
- **ORM**: Drizzle ORM with Drizzle Kit for migrations
- **Connection**: @neondatabase/serverless for serverless database connections

### Development Tools
- **Build Tools**: Vite, esbuild, TypeScript compiler
- **Replit Integration**: Replit-specific plugins for development environment
- **Development Server**: tsx for TypeScript execution in development

### Asset Management
- **Images**: Attached assets directory for local image storage
- **Fonts**: Google Fonts integration for typography
- **Icons**: Lucide React for consistent iconography

### Session and Security
- **Session Storage**: connect-pg-simple for PostgreSQL session storage
- **Environment Variables**: DATABASE_URL for database connection configuration
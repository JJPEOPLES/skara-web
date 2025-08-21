# Skara.js Documentation Website

## Overview

This is a landing page/documentation website for Skara.js, a fictional JavaScript framework inspired by Skara Brae (the "Neolithic Pompeii" of the Orkney Islands). The project showcases a complete full-stack application built with React, TypeScript, and Express.js, designed to present framework documentation with an elegant, stone-themed design aesthetic.

The website includes comprehensive documentation sections covering the framework's philosophy, features, API reference, code examples, and getting started guide. It serves as both a marketing site and technical documentation hub for the fictional framework.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript for type safety and modern development practices
- **Routing**: Wouter for lightweight client-side routing with a simple Switch/Route pattern
- **Styling**: Tailwind CSS with custom design system featuring stone-themed color palette and typography
- **UI Components**: Shadcn/ui component library providing consistent, accessible UI elements
- **State Management**: TanStack Query for server state management and data fetching
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Server Framework**: Express.js with TypeScript for RESTful API development
- **Development Setup**: Custom Vite integration for SSR-ready development environment
- **Storage Layer**: Modular storage interface with in-memory implementation (MemStorage class)
- **Route Organization**: Centralized route registration system with `/api` prefix convention

### Design System
- **Typography**: Multi-font approach using Inter (sans-serif), Crimson Text (serif), and JetBrains Mono (monospace)
- **Color Scheme**: Stone-inspired neutral palette with ancient teal and amber accent colors
- **Component Structure**: Atomic design approach with reusable UI components
- **Responsive Design**: Mobile-first approach with Tailwind's responsive utilities

### Data Layer
- **Database ORM**: Drizzle ORM configured for PostgreSQL with Neon Database integration
- **Schema Management**: Shared schema definitions between client and server
- **Type Safety**: Zod schemas for runtime validation and TypeScript inference
- **Migration System**: Drizzle Kit for database schema migrations

### Development Workflow
- **Monorepo Structure**: Client, server, and shared code organized in separate directories
- **TypeScript Configuration**: Unified tsconfig with path mappings for clean imports
- **Build Process**: Separate build steps for client (Vite) and server (esbuild)
- **Development Server**: Hot reload with Vite dev server integration

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React, React DOM, React Query for frontend functionality
- **Routing**: Wouter for lightweight client-side navigation
- **UI Framework**: Radix UI primitives with Shadcn/ui component library
- **Styling**: Tailwind CSS with PostCSS for utility-first styling

### Backend Dependencies
- **Server Framework**: Express.js with TypeScript support
- **Database**: Drizzle ORM with PostgreSQL dialect and Neon Database serverless driver
- **Session Management**: PostgreSQL-backed session store (connect-pg-simple)
- **Build Tools**: esbuild for server bundling, tsx for development execution

### Development Tools
- **Build System**: Vite with React plugin and Replit integration
- **TypeScript**: Full TypeScript support across client, server, and shared code
- **Code Quality**: ESLint and Prettier configurations (implied by project structure)
- **Deployment**: Configured for production deployment with static file serving

### Third-Party Integrations
- **Database Provider**: Neon Database for PostgreSQL hosting
- **Font Loading**: Google Fonts integration for typography
- **Development Platform**: Replit-specific plugins and configurations for cloud development
- **Syntax Highlighting**: Custom syntax highlighter component for code examples
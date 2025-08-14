# MediaStream Admin Dashboard

## Overview

MediaStream is a full-stack web application for managing and streaming media assets with admin capabilities. The application provides a comprehensive dashboard for administrators to upload, manage, and monitor video and audio content, along with detailed analytics and user management features.

## Current Implementation Status (August 2025)

### ✅ Completed Core Features
- **Database Schema**: AdminUser, MediaAsset, MediaViewLog tables with proper relations
- **JWT Authentication**: Secure login/signup with token-based auth and bcrypt password hashing
- **Media Management**: Upload media metadata, view assets, generate secure streaming URLs
- **Analytics System**: View tracking with IP-based logging and dashboard statistics
- **Admin Dashboard**: Complete UI with sidebar navigation, stats cards, and data tables
- **API Endpoints**: All required REST endpoints implemented and tested

### 🔄 Future Enhancements Planned
- **Role-based Permissions**: Add admin, moderator, viewer roles with granular access control
- **File Upload Handling**: Direct file upload instead of URL-based media references
- **Media Transcoding**: Automatic format conversion and quality optimization
- **Enhanced Dashboard**: More detailed analytics, charts, and reporting features
- **API Security**: Rate limiting, quotas, and advanced security measures

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript for type safety and developer experience
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent, accessible UI components
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Form Handling**: React Hook Form with Zod validation schemas
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript for end-to-end type safety
- **Authentication**: JWT-based authentication with bcrypt for password hashing
- **API Design**: RESTful endpoints with proper HTTP status codes and error handling
- **Middleware**: Custom authentication middleware and request logging

### Database Layer
- **ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL with Neon serverless hosting
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Connection**: Connection pooling for efficient database access

### Authentication & Authorization
- **Strategy**: JWT tokens stored in localStorage for session management
- **Security**: Bcrypt password hashing with salt rounds
- **Role-based Access**: Admin user system with protected routes
- **Token Management**: Automatic token validation and refresh handling

### Media Management
- **Asset Types**: Support for video and audio files
- **Storage**: External file storage with URL-based references
- **Metadata**: Title, type, creation timestamps, and file URLs
- **Analytics**: View tracking with IP-based analytics and usage statistics

### Development Environment
- **Hot Reload**: Vite development server with HMR
- **Error Handling**: Runtime error overlay for development
- **Path Aliases**: TypeScript path mapping for clean imports
- **Linting**: ESLint and TypeScript compiler checks

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **@neondatabase/serverless**: WebSocket-based database client for serverless environments

### UI Libraries
- **Radix UI**: Headless, accessible component primitives
- **Lucide React**: Icon library for consistent iconography
- **Tailwind CSS**: Utility-first CSS framework
- **shadcn/ui**: Pre-built component library built on Radix UI

### Development Tools
- **Vite**: Build tool and development server
- **TypeScript**: Static type checking
- **Drizzle Kit**: Database schema management and migrations
- **ESBuild**: Fast JavaScript bundler for production builds

### Authentication & Security
- **jsonwebtoken**: JWT token generation and verification
- **bcrypt**: Password hashing and verification
- **Zod**: Runtime type validation and schema parsing

### Data Management
- **TanStack Query**: Server state management, caching, and synchronization
- **React Hook Form**: Form state management and validation
- **date-fns**: Date formatting and manipulation utilities
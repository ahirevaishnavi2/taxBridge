# TaxBridge - Cross-Border Tax Credit Settlement System

## Overview

TaxBridge is a blockchain-powered cross-border tax credit settlement system designed specifically for migrant workers and global citizens. The platform enables transparent, secure, and automated tax credit transfers between countries, starting with bilateral pilot corridors (such as India-Germany). The system addresses the challenges of double taxation, complex manual filings, and lack of transparency in cross-border tax processes by leveraging blockchain technology, decentralized identity (DID), and zero-knowledge proofs.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The client-side is built as a React single-page application using modern web technologies:
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server for fast hot-reloading
- **Wouter** for lightweight client-side routing
- **TanStack Query** for server state management and API caching
- **Shadcn/ui** component library built on Radix UI primitives for accessible UI components
- **Tailwind CSS** for utility-first styling with custom design system variables

### Backend Architecture
The server follows a RESTful API pattern with Express.js:
- **Express.js** server with TypeScript for API endpoints
- **In-memory storage** implementation using Map-based data structures (IStorage interface allows for easy database swapping)
- **Zod schemas** for request/response validation and type safety
- **Session-based authentication** with simple username/password login
- RESTful endpoints for user management, receipt handling, and blockchain transaction simulation

### Database Schema Design
The application uses a PostgreSQL-compatible schema with Drizzle ORM:
- **Users table**: Stores personal details, tax identities (PAN, Aadhaar, TIN), DID, and MTI (Migrant Tax Identity)
- **Receipts table**: Tax receipts with IPFS hashing, blockchain transaction references, and ZKP proofs
- **Blockchain transactions table**: Simulated blockchain operations for tax credit settlements
- **Country nodes table**: Network infrastructure for bilateral tax agreements

### Blockchain Simulation Layer
Since this is a demonstration system, blockchain operations are simulated:
- **BlockchainSimulator class** mimics real blockchain operations
- **Transaction types**: ZKP verification, credit settlement, DTAA updates, MTI registration
- **Network visualization** shows country nodes and transaction flows
- **DID generation** follows W3C standards for decentralized identity

### Authentication and Identity
- **Simple session-based auth** for demonstration purposes
- **DID (Decentralized Identity)** generation for cross-border tax identities
- **MTI (Migrant Tax Identity)** as human-readable identifier
- **Role-based access** (user, admin, country_authority) for different system functionalities

### File Upload and Storage
- **IPFS integration** (simulated) for decentralized receipt storage
- **Zero-knowledge proofs** (simulated) for privacy-preserving verification
- **Receipt metadata** stored on-chain while actual documents remain off-chain

## External Dependencies

### Core Framework Dependencies
- **@neondatabase/serverless**: PostgreSQL database connectivity for production deployment
- **drizzle-orm** and **drizzle-kit**: Type-safe ORM for database operations and migrations
- **express**: Node.js web framework for API server
- **react** and **react-dom**: Core React library for frontend
- **@tanstack/react-query**: Server state management and caching

### UI and Styling
- **@radix-ui/react-***: Accessible, unstyled UI primitives (accordion, dialog, select, etc.)
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Utility for creating variant-based component APIs
- **lucide-react**: Icon library for consistent iconography

### Form Handling and Validation
- **react-hook-form**: Performant forms with minimal re-renders
- **@hookform/resolvers**: Integration between react-hook-form and validation libraries
- **zod**: TypeScript-first schema validation
- **drizzle-zod**: Automatic Zod schema generation from Drizzle schemas

### Development and Build Tools
- **vite**: Fast build tool and development server
- **typescript**: Static type checking
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay for Replit environment
- **tsx**: TypeScript execution engine for development server

### Additional Utilities
- **date-fns**: Date manipulation library
- **clsx** and **tailwind-merge**: Utility for conditional CSS classes
- **nanoid**: URL-safe unique string generator
- **cmdk**: Command palette component for enhanced UX

The system is designed to be easily deployable on Replit with PostgreSQL database provisioning, while maintaining the flexibility to scale to production environments with real blockchain integration.
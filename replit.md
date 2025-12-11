# PrivateSearch - Privacy-Focused Search Engine

## Overview

PrivateSearch is a privacy-focused meta-search engine that aggregates results from multiple SearXNG instances without tracking users. The application provides anonymous web searching with features like category filtering (web, images, videos, news, files), encrypted connections, and no logging of search history.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with CSS variables for theming
- **UI Components**: shadcn/ui component library (Radix UI primitives)
- **Build Tool**: Vite with hot module replacement

The frontend follows a component-based architecture with:
- Page components in `client/src/pages/`
- Reusable components in `client/src/components/`
- UI primitives in `client/src/components/ui/`

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript (compiled with tsx for development, esbuild for production)
- **API Pattern**: RESTful endpoints under `/api/`

The server uses a clean separation:
- `server/index.ts` - Express app setup and middleware
- `server/routes.ts` - API route registration
- `server/searxng.ts` - SearXNG integration logic
- `server/static.ts` - Static file serving for production

### Search Implementation
The search functionality queries multiple public SearXNG instances with failover:
- Requests are sent to SearXNG instances with 10-second timeouts
- If one instance fails, the next in the list is tried
- Results are normalized to a consistent format
- Categories supported: general, images, videos, news, files

### Data Layer
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Schema**: Defined in `shared/schema.ts` using Zod for validation
- **Current State**: Minimal schema - primarily used for search query validation
- **Database**: PostgreSQL (when provisioned via DATABASE_URL)

### Design System
- Dark theme by default with privacy-focused aesthetic
- Font stack: Inter (primary), JetBrains Mono (technical content)
- Spacing based on Tailwind primitives (2, 4, 6, 8, 12, 16)
- Component styling via CSS variables for consistent theming

## External Dependencies

### Third-Party Services
- **SearXNG Instances**: Multiple public metasearch instances for search aggregation
  - searx.be, search.bus-hit.me, priv.au, searx.tiekoetter.com, search.sapti.me

### Database
- **PostgreSQL**: Required for production (configured via DATABASE_URL environment variable)
- **Drizzle Kit**: Database migrations stored in `/migrations`

### Key NPM Packages
- `@tanstack/react-query` - Server state management
- `drizzle-orm` / `drizzle-zod` - Database ORM and validation
- `express` - HTTP server framework
- `wouter` - Client-side routing
- `zod` - Schema validation
- Radix UI primitives - Accessible UI components
# Discord Clone - Phase 1, Phase 2 & Phase 3 (Complete)

Full-stack Discord clone built with Next.js (App Router), TypeScript, Tailwind CSS, and Prisma (SQLite).

## Features Implemented
- **Project Setup**: Next.js App Router, TypeScript, Tailwind CSS.
- **Database Schema**: Prisma ORM models for Users, Servers, ServerMembers, Channels, and Messages.
- **Authentication**: JWT-based secure auth with password hashing (bcrypt) and session cookies.
- **User Profiles & Presence**: Real-time presence indicators (Online, Idle, DND, Offline), custom status support, and interactive UserPopover profile cards.
- **Responsive 4-Column App Shell**: Servers sidebar, Channels sidebar, Main chat area, and Member/Info sidebar with mobile/tablet drawers.
- **Phase 2 - Advanced Server & Chat Features**:
  - Server invite codes & joining via invite links.
   - Role management (Administrator / Member permissions) and direct messaging API routes.
  - Rich text chat with message history, file attachments support, editing, and deletion.
   - Voice channel categories with interactive collapse/expand, connected participant state simulation, and VoiceChannel WebRTC grid component.
- **Phase 3 - Scaling, Polish & Deployment**:
   - Comprehensive unit test suite for auth hashing & JWT generation in Rust.
   - Docker Compose containerization for PostgreSQL & backend services.
   - Connection pooling optimizations.

## Getting Started
1. Install dependencies:
   ```bash
   npm install
   ```
2. Set up database:
   ```bash
   npx prisma db push
   ```
3. Run development server:
   ```bash
   npm run dev
   ```
4. Run with Docker Compose:
   ```bash
   docker-compose up --build
   ```

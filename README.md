# Discord Clone - Phase 1

Full-stack Discord clone built with Next.js (App Router), TypeScript, Tailwind CSS, and Prisma (SQLite).

## Features Implemented in Phase 1
- **Project Setup**: Next.js App Router, TypeScript, Tailwind CSS.
- **Database Schema**: Prisma ORM models for Users, Servers, ServerMembers, Channels, and Messages.
- **Authentication**: JWT-based secure auth with password hashing (bcrypt) and session cookies.
- **User Profiles & Presence**: Real-time presence indicators (Online, Idle, DND, Offline) and custom status support.
- **Responsive 4-Column App Shell**:
  1. Servers Sidebar (Servers navigation & add server)
  2. Channels Sidebar (Server header, text/voice channels list, user profile footer with presence switcher)
  3. Main Chat Area (Channel header, message history, message input)
  4. Member/Info Sidebar (Member list grouped by roles and presence statuses)
  - Responsive mobile/tablet drawers and toggles.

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

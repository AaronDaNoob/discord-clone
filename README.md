# Discord Clone

A production-grade, responsive, real-time chat web application modeled after Discord, built with Next.js App Router, TypeScript, Tailwind CSS, and Socket.io.

## Key Features

- **Responsive 4-Column Layout**: Desktop split-pane view featuring Server Rail, Secondary Channel/DM Sidebar, Main Chat Area, and collapsible Member List.
- **Servers & Channels**: Create and manage servers, collapsible text and voice channel categories, and invite links.
- **Direct Messaging & Friends**: Dedicated DM list view alongside server guilds with unread badges, conversation threading, presence status, and search/filter.
- **Interactive Real-Time Chat**: Instant messaging, Markdown formatting, and an interactive emoji reaction picker popup with toggleable counts.
- **Voice & Video Simulation**: Voice channel connection state with simulated audio waves and participant grids.
- **Advanced Navigation**: Quick switcher modal (`Ctrl + K`) and user profile popovers.

## Tech Stack

- **Frontend**: Next.js 15 (App Router), React 19, Tailwind CSS, Lucide React Icons, TypeScript.
- **Backend & Real-Time**: Node.js, Express, Socket.io.
- **State & Architecture**: Component-driven state management with strict type safety.

## Getting Started

```bash
# Clone the repository
git clone https://github.com/AaronDaNoob/discord-clone.git
cd discord-clone

# Install dependencies
npm install

# Run development server
npm run dev
```

## Production Build & Verification

```bash
# Typecheck and production build
npm run build
```

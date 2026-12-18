# Discord Clone - Development Roadmap

## Phase 1: Foundation (Completed)
- [x] Cargo workspace & backend project setup (Axum, Tokio, sqlx, PostgreSQL)
- [x] Database schema & migrations (users, servers, server_members, channels, messages)
- [x] Authentication system (argon2 password hashing, JWT tokens, registration, login endpoints)
- [x] Core backend services & REST APIs for servers, channels, messages
- [x] Real-time WebSocket messaging broadcast per channel
- [x] Responsive dark-mode web frontend (Discord-like UI)

## Phase 2: Advanced Features & Refinement (Current Cycle)
- [x] User profile management (avatar uploads, status updates)
- [x] Role-based server permissions (Owner, Admin, Member)
- [x] Direct messaging (DM) channels between users
- [x] Message editing and deletion via REST & WebSocket events

## Phase 3: Scaling, Polish & Deployment
- [ ] Comprehensive unit and integration test suite in Rust
- [ ] Docker Compose setup for PostgreSQL and backend service
- [ ] Performance optimizations & connection pooling tuning

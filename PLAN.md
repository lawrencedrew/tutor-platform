# Tutoring Platform MVP - Project Plan

## Goal
Build a fast, modern tutoring platform connecting students and tutors.

## Core Features (MVP)
1.  **User Authentication**:
    -   Sign up as Student or Tutor.
    -   Profile management (Bio, Subjects, Rates).
2.  **Search & Discovery**:
    -   Filter tutors by subject, price, rating.
3.  **Scheduling & Booking**:
    -   Tutor sets availability.
    -   Student books slots.
4.  **Virtual Classroom**:
    -   Video call integration (Jitsi/Daily.co or simple WebRTC).
    -   Shared whiteboard (Excalidraw wrapper).
    -   Chat.
5.  **Dashboard**:
    -   Upcoming lessons.
    -   Lesson history.

## Tech Stack (Optimized for Speed)
-   **Framework**: Next.js 14 (App Router)
-   **Language**: TypeScript
-   **Database**: SQLite (local dev) -> PostgreSQL (prod) via Prisma ORM
-   **Auth**: NextAuth.js
-   **Styling**: Tailwind CSS (fastest for UI)
-   **Realtime**: Socket.io (for chat/whiteboard signaling)

## Phase 1: Foundation (Current Step)
-   [ ] Initialize Next.js project
-   [ ] Set up Prisma schema (Users, Bookings, Subjects)
-   [ ] Create basic API routes
-   [ ] Scaffolding for Frontend (Landing, Dashboard, Profile)

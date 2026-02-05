# Deployment Guide for Vercel (No Database Version)

To deploy this project to Vercel, follow these steps:

1.  **Environment Variables**:
    *   **No database is required**. You do NOT need to set `DATABASE_URL`.
    *   The project now uses an in-memory storage for any temporary data (like leads).

2.  **Deployment**:
    *   Connect your repository to Vercel.
    *   The build command is automatically set to `npm run vercel-build`.
    *   Vercel will handle the rest.

3.  **Changes made**:
    *   **Removed Database Dependency**: Replaced PostgreSQL/Drizzle with a simple in-memory storage (`MemStorage`).
    *   **Fixed 500 Error**: The server no longer crashes looking for a `DATABASE_URL`.
    *   **Optimized for Vercel**: Kept the fixes for routing and static file serving from the previous version.

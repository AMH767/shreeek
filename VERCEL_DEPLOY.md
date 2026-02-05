# Инструкция по деплою на Vercel

Ваш проект является **Fullstack** приложением (React + Express), поэтому обычный деплой как статического сайта не подходит. Я добавил необходимые файлы для работы в среде Vercel.

## Что было добавлено:

1.  **`vercel.json`**: Конфигурация для Vercel, которая разделяет API (Express) и Frontend (React).
2.  **`api/index.ts`**: Точка входа для серверной части в формате Serverless Functions.
3.  **`package.json`**: Добавлен скрипт `vercel-build`.

## Как правильно развернуть на Vercel:

1.  **Импортируйте репозиторий** в Vercel.
2.  **Настройки проекта (Project Settings):**
    *   **Framework Preset:** Vite (или Other, если не определится автоматически).
    *   **Build Command:** `npm run build`
    *   **Output Directory:** `dist/public`
3.  **Переменные окружения (Environment Variables):**
    Вам ОБЯЗАТЕЛЬНО нужно добавить следующие переменные в панели управления Vercel:
    *   `DATABASE_URL`: Ваша строка подключения к PostgreSQL (например, от Supabase или Neon).
    *   `NODE_ENV`: `production`

## Важные ограничения Vercel:

*   **База данных**: SQLite или локальный PostgreSQL работать не будут. Используйте облачные решения (например, [Neon.tech](https://neon.tech/) или [Supabase](https://supabase.com/)).
*   **Файловая система**: Vercel Serverless Functions не поддерживают запись файлов. Все данные должны храниться в БД.

## Альтернатива (если Vercel не подходит):

Если вам нужно, чтобы Node.js сервер работал постоянно (например, для WebSocket), лучше использовать:
*   **Render.com** (проще всего для Fullstack Node.js приложений).
*   **Railway.app** (отлично подходит для связки Node.js + PostgreSQL).
*   **VPS** (через Docker или PM2).

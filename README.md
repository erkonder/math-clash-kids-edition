# Math Clash Kids

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/erkonder/math-clash-kids-edition)

A full-stack Cloudflare Workers application featuring a modern React frontend with shadcn/ui components, powered by Durable Objects for stateful entities (Users, ChatBoards), and Hono for API routing. This template demonstrates multi-entity Durable Object storage with indexing for efficient listing and pagination.

## Features

- **Full-Stack Cloudflare Workers**: Serverless backend with zero-cold-start Durable Objects.
- **Reactive Frontend**: Vite + React 18 + TypeScript with TanStack Query for data fetching.
- **Modern UI**: shadcn/ui components, Tailwind CSS, Lucide icons, dark mode support.
- **Stateful Entities**: Users and ChatBoards with messages, using shared types between client/server.
- **API-First**: RESTful endpoints for CRUD operations on users, chats, and messages with pagination.
- **Production-Ready**: Error boundaries, client error reporting, CORS, health checks.
- **Type-Safe**: Shared types, Workers types, strict TypeScript.
- **Developer Experience**: Hot reload, Bun support, Wrangler deployment.

## Tech Stack

- **Frontend**: React 18, Vite, TypeScript, Tailwind CSS, shadcn/ui, TanStack Query, React Router, Framer Motion, Sonner (toasts).
- **Backend**: Cloudflare Workers, Hono, Durable Objects (GlobalDurableObject for KV-like storage + Indexes).
- **Styling**: Tailwind CSS (New York style), clsx, tw-merge, tailwindcss-animate.
- **Utilities**: Immer (state mutations), Zod (validation), Lucide React icons.
- **Dev Tools**: Bun, Wrangler, ESLint, TypeScript 5.

## Quick Start

1. **Prerequisites**:
   - [Bun](https://bun.sh/) installed.
   - [Cloudflare CLI (Wrangler)](https://developers.cloudflare.com/workers/wrangler/install-and-update/) installed.
   - Cloudflare account with Workers enabled.

2. **Clone & Install**:
   ```bash
   git clone <your-repo-url>
   cd math-clash-kids-fcd7jtibrltzj_pc1hfd6
   bun install
   ```

3. **Environment Setup**:
   ```bash
   # Login to Cloudflare
   bunx wrangler login

   # Generate types (optional, auto-runs on deploy)
   bunx wrangler types
   ```

## Local Development

1. **Start Dev Server** (frontend + worker proxy):
   ```bash
   bun run dev
   ```
   Opens at `http://localhost:3000` (or `$PORT`).

2. **Key Endpoints** (proxied via `/api/*`):
   - `GET /api/health` - Health check.
   - `GET/POST /api/users` - List/create users (supports `?cursor` & `?limit`).
   - `GET/POST /api/chats` - List/create chats.
   - `GET/POST /api/chats/:chatId/messages` - List/add messages.
   - `DELETE /api/users/:id`, `POST /api/users/deleteMany`.
   - `DELETE /api/chats/:id`, `POST /api/chats/deleteMany`.

3. **Seed Data**:
   Auto-seeds mock users/chats on first API call (via `ensureSeed`).

4. **Hot Reload**:
   Frontend: Vite HMR.
   Worker: Auto-reloads `user-routes.ts` (edit there, never touch `index.ts`).

## Usage Examples

### Frontend Data Fetching (using `api-client.ts`)
```tsx
import { api } from '@/lib/api-client';
import type { User } from '@shared/types';

// List users
const users = await api<{ items: User[]; next: string | null }>('/api/users?limit=10');

// Create user
const newUser = await api<User>('/api/users', {
  method: 'POST',
  body: JSON.stringify({ name: 'Alice' })
});
```

### Custom Entities
1. Extend `IndexedEntity` in `worker/entities.ts`.
2. Add routes in `worker/user-routes.ts`.
3. Use shared types in `shared/types.ts`.

**Example** (add to `entities.ts`):
```ts
export class GameEntity extends IndexedEntity<{ id: string; score: number }> {
  static readonly entityName = 'game';
  static readonly indexName = 'games';
}
```

## Deployment

1. **Build & Preview**:
   ```bash
   bun run build
   bun run preview
   ```

2. **Deploy to Cloudflare**:
   ```bash
   bun run deploy
   ```
   Deploys Worker + static assets (SPA fallback).

3. **Custom Domain**:
   Update `wrangler.jsonc` and run `bunx wrangler deploy`.

4. **One-Click Deploy**:
   [![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/erkonder/math-clash-kids-edition)

## Customization

- **Frontend**: Edit `src/pages/HomePage.tsx`, add routes in `src/main.tsx`.
- **Backend**: Add entities/routes in `worker/entities.ts` & `user-routes.ts`.
- **UI**: Install shadcn components: `bunx shadcn@latest add <component>`.
- **Styles**: `src/index.css` & `tailwind.config.js`.
- **Shared**: `shared/types.ts` & `mock-data.ts`.

## Troubleshooting

- **Worker Routes Fail**: Check console; edit only `user-routes.ts`.
- **Types Missing**: `bunx wrangler types`.
- **Durable Objects**: Auto-migrates via `wrangler.jsonc`.
- **Issues?** File GitHub issue with error logs.

## License

MIT. Built with [Cloudflare Workers Templates](https://developers.cloudflare.com/workers/).
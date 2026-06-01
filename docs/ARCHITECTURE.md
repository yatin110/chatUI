# Architecture Notes

This app is a Next.js frontend for a Company Investment Bank-style AI assistant. It is currently fully mocked and designed so a backend can be added behind a single service boundary.

## Directory Map

```txt
src/
  app/                  Next.js App Router entrypoints and global CSS
  components/chat/      Chat shell, composer, message list, typing, welcome state
  components/layout/    Providers and command palette
  components/sidebar/   Category and recent chat navigation
  components/ui/        Local shadcn/ui-style primitives
  hooks/                Shared React hooks
  lib/                  Static metadata and utilities
  services/             Backend-facing abstraction layer
  store/                Zustand store
  types/                Shared TypeScript domain types
```

## Core Components

`ChatShell` owns the app frame. It renders `AppSidebar`, the header, `WelcomeState` or `MessageList`, and `ChatComposer`.

`AppSidebar` owns navigation. Categories create a welcome state by clearing `activeThreadId`; recent chats restore a thread and its category.

`WelcomeState` renders the selected category hero plus workflow cards. It should stay focused on the active category and should not list all categories.

`ChatComposer` owns the send interaction. It creates the user message, starts the thread-scoped typing indicator, calls `sendChatMessage`, then appends the assistant response.

`MessageList` owns chat rendering. It supports markdown, tables, lists, code blocks, entrance motion, assistant text reveal, and auto-scroll.

## Store Shape

The Zustand store in `src/store/chat-store.ts` is the source of truth for:

- active category
- active thread
- all chat threads
- sidebar collapsed/mobile state
- current typing thread
- theme

Prefer adding store actions when behavior spans multiple components. Keep direct component mutations out of the UI.

## Service Boundary

`src/services/chatService.ts` is intentionally tiny:

```ts
export async function sendChatMessage(request: ChatServiceRequest): Promise<string>
```

Future FastAPI work should keep this function as the adapter. A later implementation can call an endpoint like `/api/chat`, include `message`, `categoryId`, and `history`, then return the assistant text or a typed response adapted to UI needs.

## Styling System

Global design tokens live in `src/app/globals.css`. Tailwind utilities use those CSS variables through Tailwind v4. The default brand feel is dark-first, Company red, glass panels, and compact enterprise spacing.

Avoid creating new one-off color systems. If a new branded surface is needed, add or reuse tokens in `globals.css`.

## Motion System

Motion is intentionally lightweight:

- sidebar width and mobile drawer transitions
- welcome/message view transitions
- message row entrance
- assistant response reveal
- typing indicator dots
- button/category hover feedback

Prefer small spring transitions and avoid large background animation loops.

## Integration Checklist

When connecting this UI to a larger app:

1. Decide whether this app remains a standalone Next app or becomes a route/module inside the parent app.
2. Preserve `src/services/chatService.ts` as the boundary between UI and backend.
3. Map the parent app auth/session context into the service layer, not the visual components.
4. Keep category IDs stable unless backend contracts require a migration.
5. Add error and empty states in the service or mutation path before introducing streaming.
6. For streaming responses, extend `Message` or add a draft assistant message action in the Zustand store.

## Common Safe Changes

- Add a new category in `src/lib/categories.ts`.
- Change welcome copy in `src/lib/categories.ts`.
- Change recent chat mock seeds in `src/lib/mock-data.ts`.
- Adjust workflow cards in `src/lib/neo-framework.ts`.
- Replace mocked response text in `src/services/chatService.ts`.
- Add markdown components or syntax highlighting inside `MessageList`.

## Things To Avoid

- Do not add backend calls directly in `ChatComposer` or `MessageList`.
- Do not duplicate category selection in the main content.
- Do not make `isTyping` global again; keep typing tied to `typingThreadId`.
- Do not remove reduced-motion handling from response animation.
- Do not add broad Zustand subscriptions to the composer just to read history.

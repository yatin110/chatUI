# Copilot Instructions

This repository is the standalone UI shell for a Company Investment Bank-style AI assistant. Treat it as a premium enterprise chat frontend that will later be embedded into a larger app and connected to a FastAPI backend.

## Product Intent

- Build a polished, dark-first AI chat UI for internal financial or technology users.
- Keep the experience restrained, professional, and Company-inspired: red accent, crisp typography, glass panels, subtle motion, strong spacing.
- The sidebar is the primary navigation surface for categories and recent chats.
- The main welcome area should not duplicate sidebar category pickers.
- Backend integration is intentionally deferred. Do not call external AI APIs directly from UI components.

## Tech Stack

- Next.js App Router
- React 19
- TypeScript strict mode
- Tailwind CSS v4
- shadcn/ui-style local primitives in `src/components/ui`
- Framer Motion for micro-interactions
- Zustand for chat UI state
- TanStack Query prepared for future backend calls
- Lucide React icons

## Important Files

- `src/app/page.tsx`: renders the chat shell.
- `src/app/layout.tsx`: metadata and dark-first HTML class.
- `src/app/globals.css`: design tokens, Company palette, markdown styling, glassmorphism.
- `src/components/chat/chat-shell.tsx`: top-level layout, header, sidebar, welcome/messages switch, composer.
- `src/components/chat/chat-composer.tsx`: message input, send mutation, mocked response orchestration.
- `src/components/chat/message-list.tsx`: conversation rendering, markdown, typing/reveal animations, auto-scroll.
- `src/components/chat/welcome-state.tsx`: selected-category hero and workflow cards.
- `src/components/sidebar/app-sidebar.tsx`: categories and recent chats.
- `src/components/layout/command-palette.tsx`: Cmd/Ctrl+K actions.
- `src/store/chat-store.ts`: Zustand state for active category/thread, messages, sidebar, theme, typing thread.
- `src/services/chatService.ts`: the only service boundary for chat responses. Replace this for FastAPI.
- `src/lib/categories.ts`: category metadata.
- `src/lib/neo-framework.ts`: workflow card metadata.
- `src/lib/mock-data.ts`: recent chat seed data.

## State Model

- A `ChatThread` has `id`, `title`, `categoryId`, `updatedAt`, and `messages`.
- A `Message` has `id`, `role`, `content`, `createdAt`, and `categoryId`.
- `activeCategoryId` controls the sidebar selection and welcome copy.
- `activeThreadId` is `null` on the welcome state.
- `typingThreadId` is thread-scoped, not global, so typing indicators do not leak between chats.
- Use store actions instead of mutating thread/message arrays directly.

## Chat Flow

1. User types in `ChatComposer`.
2. `ensureThread` creates a thread if needed.
3. User message is added to Zustand.
4. `typingThreadId` is set.
5. `sendChatMessage` returns the mocked assistant response.
6. Assistant message is added to the same thread.
7. `typingThreadId` is cleared.
8. `MessageList` animates the row, reveals assistant text, and scrolls to the bottom.

## Backend Integration Rule

When integrating FastAPI, change `src/services/chatService.ts` first. Keep components calling:

```ts
sendChatMessage({ message, categoryId, history })
```

Prefer returning a typed response from the service and adapting it there. Avoid scattering `fetch` calls through components.

## UI Rules

- Keep Company branding subtle and professional.
- Preserve dark mode as the default.
- Use existing UI primitives before adding new libraries.
- Use Lucide icons for icon buttons.
- Use Framer Motion only where it adds clarity: sidebar transitions, message entrance, typing, hover feedback.
- Do not re-add a large New Chat button in the sidebar unless product requirements change.
- Do not re-add main-page category cards; categories already live in the sidebar.
- Keep cards and panels sharp or mildly rounded, not pill-like.
- Avoid heavy decorative backgrounds that reduce readability.

## Performance Rules

- Avoid subscribing components to broad Zustand slices on hot paths.
- In composer code, read full thread history lazily with `useChatStore.getState()` only when sending.
- Keep message rows memoized when possible.
- Avoid synchronous expensive markdown work outside the message row.
- Keep animation effects small and respect reduced-motion preferences.

## Verification

Before handing off changes, run:

```bash
./.tools/node-local .tools/package/bin/pnpm.cjs run typecheck
./.tools/node-local .tools/package/bin/pnpm.cjs run lint
```

For production build verification on this local Mac/WASM setup, use Webpack:

```bash
env NEXT_TEST_WASM=1 NEXT_TEST_WASM_DIR=/Users/yatinmehta/Documents/chatapp/node_modules/@next/swc-wasm-nodejs ./.tools/node-local node_modules/next/dist/bin/next build --webpack
```

The default `next build` may fail locally because Turbopack native bindings are unavailable on this environment.

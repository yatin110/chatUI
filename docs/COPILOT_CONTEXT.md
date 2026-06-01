# Copilot Context Pack

Use this file as a compact briefing before making changes.

## One-Sentence Summary

This is a premium, dark-first Company Investment Bank AI chat frontend with mocked responses and a clean service boundary for later FastAPI integration.

## Current Product Decisions

- Sidebar categories are the primary category selector.
- Main welcome state shows only the active category context, not all categories.
- Recent chat history is labeled `Recent Chats`.
- New chat creation is available through the command palette and implicit category/thread flow, not a large sidebar button.
- Assistant responses are mocked until backend integration is ready.
- The app defaults to dark mode.

## Existing Categories

- `general`: broad Investment Bank questions
- `pure`: Pure Documentation
- `datasens`: Datasens Documentation
- `country-risk`: Country Risk

## Implementation Hotspots

- Add/edit categories: `src/lib/categories.ts`
- Add/edit workflow cards: `src/lib/neo-framework.ts`
- Mock history: `src/lib/mock-data.ts`
- Send response logic: `src/components/chat/chat-composer.tsx`
- Backend adapter: `src/services/chatService.ts`
- Message animations and markdown: `src/components/chat/message-list.tsx`
- Sidebar labels and navigation: `src/components/sidebar/app-sidebar.tsx`

## FastAPI Target Shape

The future backend can be integrated behind:

```ts
sendChatMessage({
  message,
  categoryId,
  history
})
```

A likely request body:

```json
{
  "message": "User prompt",
  "categoryId": "general",
  "history": [
    {
      "role": "user",
      "content": "Previous message"
    }
  ]
}
```

A likely response body:

```json
{
  "message": "Assistant response text"
}
```

Keep this mapping inside `src/services/chatService.ts`.

## Preferred Coding Style

- Use TypeScript types from `src/types/chat.ts`.
- Use `cn` from `src/lib/utils.ts` for conditional classes.
- Use local UI primitives from `src/components/ui`.
- Keep components small and preserve existing folder boundaries.
- Prefer static metadata arrays in `src/lib` for UI configuration.
- Use Framer Motion sparingly and keep transitions fast.

## Verification Commands

```bash
./.tools/node-local .tools/package/bin/pnpm.cjs run typecheck
./.tools/node-local .tools/package/bin/pnpm.cjs run lint
```

Production build on this machine:

```bash
env NEXT_TEST_WASM=1 NEXT_TEST_WASM_DIR=/Users/yatinmehta/Documents/chatapp/node_modules/@next/swc-wasm-nodejs ./.tools/node-local node_modules/next/dist/bin/next build --webpack
```

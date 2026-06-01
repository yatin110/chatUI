# Company Investment Bank AI

A Company Neo-inspired Investment Bank AI chat frontend built with Next.js, React, TypeScript, Tailwind CSS, shadcn/ui-style components, Framer Motion, Lucide icons, Zustand, and TanStack Query.

## Features

- Responsive AI chat experience with mocked assistant responses
- Company Investment Bank-inspired dark-first interface
- Collapsible desktop sidebar and mobile drawer
- Sidebar category navigation for General, Pure Documentation, Datasens Documentation, and Country Risk
- Category-aware welcome states and workflow cards
- Markdown-ready assistant messages with tables, lists, and code blocks
- Smooth typing, response reveal, and auto-scroll behavior
- Auto-growing composer with character count and category context
- Cmd/Ctrl + K command palette for new chat, category switching, and history search
- Dark and light themes, with dark as the default
- `services/chatService.ts` abstraction for future FastAPI integration

## Copilot Knowledge

This repo includes compact context files for GitHub Copilot:

- `.github/copilot-instructions.md`: primary repository instructions for Copilot
- `docs/ARCHITECTURE.md`: architecture, state, service boundary, and integration notes
- `docs/COPILOT_CONTEXT.md`: short context pack for quick future handoffs

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Future FastAPI Integration

Replace the implementation in `src/services/chatService.ts` with a `fetch` call to your backend. The UI already calls `sendChatMessage` through a single service boundary, so the component layer should not need to change.

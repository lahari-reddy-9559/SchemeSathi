# CivicGuide AI

CivicGuide AI is a polished frontend prototype for discovering government schemes, understanding potential eligibility, preparing documents, and following application steps through a friendly AI-style assistant.

This version intentionally uses mock data and local state only. It is designed as a production-style college project prototype that can later be connected to a REST API, eligibility engine, and AI assistant service.

## Features

- Responsive landing page with CivicGuide AI branding
- Mock login and registration flows
- Personalized dashboard with:
  - Primary service actions
  - Quick assistant prompts
  - Recommended schemes
  - Demonstration statistics
- AI assistant prototype with:
  - Suggested prompts
  - Mock conversation history
  - Typing indicator
  - Separated mock response service
  - Contextual navigation actions
- Scheme explorer with:
  - Search
  - Category, state, audience, and benefit filters
  - Sorting
  - Load-more interaction
  - Empty search state
- Scheme detail pages with:
  - Benefits
  - Eligibility checklist
  - Required documents
  - Application timeline
  - Official-portal disclaimer
- Eligibility checker with validation and mock profile-match results
- Document guide
- Application guide
- User profile with preferences and recent activity
- Responsive mobile navigation
- Accessible labels, focus states, semantic controls, and error messaging

## Tech stack

- React
- Vite
- TypeScript-compatible React scaffold
- Tailwind CSS
- Wouter for client-side routing
- Lucide React for icons
- Local component state for frontend interactions

## Project structure

```text
src/
├── components/
│   └── civic.tsx              # Shared CivicGuide layout and reusable UI
├── data/
│   └── schemes.ts             # Clearly marked fictional scheme data
├── pages/
│   ├── assistant.tsx
│   ├── auth.tsx
│   ├── dashboard.tsx
│   ├── eligibility.tsx
│   ├── guides.tsx
│   ├── landing.tsx
│   ├── profile.tsx
│   ├── scheme-detail.tsx
│   └── schemes.tsx
├── services/
│   └── mockAssistant.ts       # Replaceable mock assistant response layer
├── App.tsx                    # Route definitions
├── index.css                  # Theme tokens and global styles
└── main.tsx                   # Application entry point
```

## Run locally

From the workspace root:

```bash
pnpm install
pnpm --filter @workspace/civicguide-ai run dev
```

The Vite app expects `PORT` and `BASE_PATH` to be supplied by the managed workflow. For a direct local build, provide them explicitly:

```bash
PORT=25077 BASE_PATH=/ pnpm --filter @workspace/civicguide-ai run build
```

Useful checks:

```bash
pnpm --filter @workspace/civicguide-ai run typecheck
pnpm --filter @workspace/civicguide-ai run build
```

## Current limitations

- No real authentication or user accounts
- No backend or database
- No live government data
- No verified government URLs
- No real AI, translation, voice, or file-upload integrations
- Eligibility results are illustrative profile matches, not official decisions
- All changes are local to the current browser session

## Future backend integration plan

The frontend is intentionally separated into UI, mock data, and mock service layers so the mock implementations can be replaced without redesigning the product:

1. Add a REST API between the React frontend and a Flask or equivalent backend.
2. Replace `src/data/schemes.ts` with API queries for verified scheme records.
3. Replace `src/services/mockAssistant.ts` with an assistant service adapter.
4. Connect the eligibility form to a server-side eligibility engine.
5. Add real authentication and persisted user profiles.
6. Add verified official URLs, document requirements, deadlines, and application status data.
7. Add translation and optional voice/file features behind explicit user consent.

Until those integrations exist, the interface should continue to label all data and results as demonstration guidance.
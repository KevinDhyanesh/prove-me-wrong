# Prove Me Wrong: app

Next.js app. One screen: choose an Excalidraw feature (or paste feedback), describe an idea, get the case against it.

- `src/lib/verify.ts`: the word-for-word quote check and people count. Code, not the AI, removes failed quotes and empty claims.
- `src/lib/analyze.ts`: the AI step (AI SDK via Vercel AI Gateway, server only). Model set by `AI_MODEL`.
- `src/data/*.json`: feedback written before each decision date, built by `../scripts/build_app_data.py`. Authors stay on the server.
- `npm test`: quote-check tests (an altered quote is rejected).

Local run needs `AI_GATEWAY_API_KEY` in `.env.local` (never committed). On Vercel the gateway authenticates with OIDC, so no key is stored.

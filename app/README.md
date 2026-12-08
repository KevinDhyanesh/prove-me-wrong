# Prove Me Wrong: app

Next.js app. One screen: choose an Excalidraw feature (or paste feedback), describe an idea, get the case against it.

- `src/lib/verify.ts`: the word-for-word quote check and people count. Code, not the AI, removes failed quotes and empty claims.
- `src/lib/analyze.ts`: the AI step (AI SDK via Vercel AI Gateway, server only). Model set by `AI_MODEL`.
- `src/data/*.json`: feedback written before each decision date, built by `../scripts/build_app_data.py`. Authors stay on the server.
- `npm test`: quote-check tests (an altered quote is rejected).

## Run it on your own computer

You need [Node.js 22 or newer](https://nodejs.org) and an [Anthropic API key](https://console.anthropic.com/settings/keys).

```
git clone https://github.com/KevinDhyanesh/prove-me-wrong.git
cd prove-me-wrong/app
npm install
copy .env.example .env.local      (on Mac or Linux: cp .env.example .env.local)
```

Open `.env.local` in a text editor and paste your key after `ANTHROPIC_API_KEY=`. Then:

```
npm run dev
```

Open http://localhost:3000. The key stays in `.env.local`, which git ignores, and is only used by the server.

On Vercel without `ANTHROPIC_API_KEY`, the app uses Vercel AI Gateway instead, which needs no stored key.

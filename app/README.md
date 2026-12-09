# Prove Me Wrong: app

Next.js app. One screen: choose an Excalidraw feature (or paste feedback), describe an idea, get the case against it.

- `src/lib/verify.ts`: the word-for-word quote check and people count. Code, not the AI, removes failed quotes and empty claims.
- `src/lib/analyze.ts`: the AI step (AI SDK via Vercel AI Gateway, server only). Model set by `AI_MODEL`.
- `src/data/*.json`: feedback written before each decision date, built by `../scripts/build_app_data.py`. Authors stay on the server.
- `npm test`: quote-check tests (an altered quote is rejected).

## Run it on your own computer

You need [Node.js 22 or newer](https://nodejs.org) and an [Anthropic API key](https://console.anthropic.com/settings/keys).
On Windows PowerShell, type `npm.cmd` wherever this says `npm`.

```
git clone https://github.com/KevinDhyanesh/prove-me-wrong.git
cd prove-me-wrong
npm run setup
copy app\.env.example app\.env.local      (Mac or Linux: cp app/.env.example app/.env.local)
```

Open `app/.env.local` in a text editor and paste your key after `ANTHROPIC_API_KEY=`. Then, from the `prove-me-wrong` folder:

```
npm run dev
```

Open the address it prints, usually http://localhost:3000. If port 3000 is busy it picks 3001: use the address it prints. Before starting, it checks your Node version, the installed packages and the key, and says what to fix.

No API credit? Choose a feature and press **Show saved sample**. It shows a saved earlier result with a "Saved sample, not a live run" badge, and needs no key or network.

Already cloned? Run `git pull` in the `prove-me-wrong` folder first.

On Vercel without `ANTHROPIC_API_KEY`, the app uses Vercel AI Gateway instead, which needs no stored key.

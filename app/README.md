# Prove Me Wrong: app

Next.js app. One screen: choose an Excalidraw feature (or paste feedback), describe an idea, get the case against it.

- `src/lib/verify.ts`: the word-for-word quote check and people count. Code, not the AI, removes failed quotes and empty claims.
- `src/lib/analyze.ts`: the AI step (AI SDK, server only). Uses the Google Gemini API: `gemini-3.8-flash`, then `gemini-3.5-flash-lite` if that is overloaded, over its limit or slower than 60 seconds. `AI_MODEL` replaces both with one model.
- `src/data/*.json`: feedback written before each decision date, built by `../scripts/build_app_data.py`. Authors stay on the server.
- `npm test`: tests for the quote check, the request checks and the failure messages.

## Run it on your own computer

You need [Node.js 22 or newer](https://nodejs.org) and a [Gemini API key](https://aistudio.google.com/apikey) from Google AI Studio.
On Windows PowerShell, type `npm.cmd` wherever this says `npm`.

```
git clone https://github.com/KevinDhyanesh/prove-me-wrong.git
cd prove-me-wrong
npm run setup
copy app\.env.example app\.env.local      (Mac or Linux: cp app/.env.example app/.env.local)
```

Open `app/.env.local` in a text editor and paste your key after `GEMINI_API_KEY=`. Then, from the `prove-me-wrong` folder:

```
npm run dev
```

Open the address it prints, usually http://localhost:3000. If port 3000 is busy it picks 3001: use the address it prints. Before starting, it checks your Node version, the installed packages and the key, and says what to fix.

No API credit? Choose a feature and press **Show saved sample**. It shows a saved earlier result with a "Saved sample, not a live run" badge, and needs no key or network.

Already cloned? Run `git pull` in the `prove-me-wrong` folder first.

On Vercel, add `GEMINI_API_KEY` under the project's Settings > Environment Variables, then redeploy.

The key is read only on the server. Without it, the app uses `ANTHROPIC_API_KEY` if that is set, and otherwise Vercel AI Gateway (on Vercel only).

On Gemini's free tier, Google may use what you send to improve its products. Don't paste private customer feedback with a free-tier key.

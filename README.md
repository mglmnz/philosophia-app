# Philosophia (web app)

Free, anonymous web companion to the [Philosophia skill pack](https://github.com/mglmnz/philosophia).
Five Claude-driven workflows for rigorous philosophical inquiry, with a session-only knowledge base you export as a ZIP.

## Local dev

```
cp .env.example .env.local
# fill in ANTHROPIC_API_KEY, TURNSTILE_*, UPSTASH_*
npm install
npm run dev
```

## Tests

```
npm test            # unit
npm run test:e2e    # Playwright smoke
```

## Deploy

Docker (Next.js standalone). Hosted on Coolify. See `Dockerfile`.

## Architecture

- Next.js 16 App Router (server route handlers stream SSE)
- Anthropic SDK + hosted `web_search`
- Skill workflows = system prompts vendored from the Philosophia skill pack
- KB = Dexie/IndexedDB, exports as ZIP via JSZip
- Abuse: Cloudflare Turnstile + Upstash sliding-window + Anthropic console hard cap

## License

MIT.

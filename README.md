# Aura Brand Alchemy

Infer a **voice system** from example lines you already like, then generate a **specific deliverable** (launch post, tagline set, landing hero, etc.) with rationale—returned as structured JSON.

## What it is

A BYOK Next.js tool for **brand-consistent copy** when you have fragments of “good” writing but not a formal style guide. It outputs voice DNA, lexicon, micro-lines, the requested asset in Markdown, and why it fits.

## Why it’s useful

- Bridges **founder voice** and **scale** without diluting tone.
- Surfaces **do / don’t** and **signature moves** so freelancers stay aligned.
- Gives **rationale** for stakeholder review—not black-box fluff.
- Faster than a full workshop when you only need one asset class.

## Where you can use it

- **B2B SaaS marketing** — product launches, changelog voice, enterprise landing pages.
- **Agencies** — rapid client onboarding from pasted email threads or past ads.
- **Employer brand** — careers page and LinkedIn from existing employee quotes.
- **Indie makers** — consistent Product Hunt / X / newsletter copy from a few golden samples.

## Stack

Next.js 16 · React 19 · TypeScript · Tailwind CSS v4 · OpenAI Chat Completions (JSON mode)

## Run locally

```bash
npm install
npm run dev
```

## Production check

```bash
npm run build
npm run start
```

## API

`POST /api/brand` · Header `Authorization: Bearer <key>`

Body: `voiceSamples` and `deliverable` (required), optional `model`.

## Suite brochure

[`docs/neuron-suite-brochure.html`](docs/neuron-suite-brochure.html) · [`docs/neuron-suite-ig-square.svg`](docs/neuron-suite-ig-square.svg)

## License

MIT

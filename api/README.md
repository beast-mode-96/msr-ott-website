# OTT 96 — Public Core/API Package

Single-person (Personal) public package for OTT 96, part of
the 96 ecosystem. This is the public client contract only: the
protection core, its formula and all customer data are private
and are never published.

## Honest status

- Ecosystem: expansion
- Frontend: live — https://beast-mode-96.github.io/msr-ott-website/
- Backend: none
- Auth: product-accounts-96-protected (one 96 login, no per-product password)
- Customer data: sealed-or-none
- productionReady: **false**
- Website live; real backend and playback are not live. Legal platform only: owned or licensed content only, never pirated content. Watch history, if synced, is sealed.

Registry-ready does not mean wired, and wired does not mean
production-ready. Do not use this package to protect real
customer data yet.

## Licence tiers

- Personal try: **FREE**, 1 person, one 96 login.
- Company: **$499/month**.
- Enterprise: **from $4,999/month**.
- Payment is not live yet; company/enterprise use needs prior
  written permission until payment and licence activation open.
  See `LICENSE`.

## Contents

- `client.mjs` — one-login descriptor, fresh-approval descriptor,
  sealed-envelope validator (refuses plaintext/secret fields) and
  `selfCheck()` against https://msr4096.com/api96/health
- `example.mjs` — runnable example
- `test_client.mjs` — offline tests
- `TRY-IT.md` — try-it guide
- `LICENSE` — licence terms

## Quick start (Node 18+)

```sh
node test_client.mjs
node example.mjs
```

Source: https://github.com/beast-mode-96/msr-ott-website/tree/main/api

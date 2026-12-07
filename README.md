# RISEFLOW AI

A responsive motivational content workspace UI built with Next.js, React, TypeScript, and Lucide icons.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Current implementation

The app includes a responsive dashboard, dark/light themes, English/Tamil/Hindi interface switching, topic discovery, video-draft creation, searchable upcoming drafts, draft removal, and settings for language and the default publishing time. Drafts are held in browser memory and are cleared on refresh.

**This repository currently contains a frontend starter, not a production-connected automation service.** Authentication, persistent multi-user storage, OTP/2FA, AI script/video generation, uploads, real analytics, Meta/Google OAuth, and scheduled publishing are not implemented. The integration buttons intentionally explain that OAuth requires a server setup rather than claiming an account is connected. No credentials or social passwords are requested or stored.

## Production integration work required

Before using real accounts or publishing, add a server-side backend with per-user authorization and database row-level ownership; secure session management and verification flows; encrypted secret storage; official Meta and Google OAuth flows with least-privilege scopes; compliant media/AI providers; private object storage; a durable queue and scheduler; publishing status/retry logs; and audit trails. Configure provider credentials as server-only environment variables, never in client code. Obtain platform API access and verify each platform's current eligibility, permissions, and publishing requirements.

## Build

```bash
npm run build
```
